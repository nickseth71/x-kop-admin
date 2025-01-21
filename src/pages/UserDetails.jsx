import * as React from "react";
import { useState, useEffect } from "react";
import {
  Button,
  Tabs,
  Tab,
  Box,
  Typography,
  Avatar,
  Grid,
  Divider,
  IconButton,
  Paper,
  FormControlLabel,
  Switch,
  Select,
  MenuItem,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import useHttpRequest from "../hooks/useHttpRequest";
import { useConsultantType } from "../shared/ConsultantTypeProvider";
import axios from "axios";
// import { chatsApi } from "../api";
// import { getConsultations } from "../api";

export default function UserDetails() {
  const { data, fetchData } = useHttpRequest();
  const { id } = useParams();
  const [userDetails, setUserDetails] = useState(null);
  const [value, setValue] = useState(0);
  const navigate = useNavigate();
  const { consultantTypes } = useConsultantType();
  const [selectedType, setSelectedType] = useState("Select Officer Type");

  useEffect(() => {
    fetchData(`/api/v1/users/singleUser/${id}`, "GET");
  }, [id]);

  useEffect(() => {
    if (data && data?._id) {
      setUserDetails(data);
      if (data?.officerDetails?.ConsultationTypeID) {
        setSelectedType(data.officerDetails.ConsultationTypeID);
      }
    }
  }, [data]);

  // useEffect(()=>{

  //   const fetchChats = async () =>{
  //     const res = await axios.get("/api/v1/chats/get","GET")
  //     console.log("=========================> chats", res.data)

  //   }
  //   fetchChats();
  // },[])

  // useEffect(() => {
  //   const fetchConsultations = async () => {
  //     try {
  //       const res = await fetchData("/api/v1/consultation/consultList", "GET");
  //       console.log("Consultations =========================>", res);
  //       if (res === undefined) {
  //         console.error("Received undefined data from fetchData");
  //       }
  //     } catch (error) {
  //       console.error("Error fetching consultations:", error);
  //     }
  //   };

  //   fetchConsultations();
  // }, []);

  const handleTabChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserDetails({ ...userDetails, [name]: value });
  };

  const handleSwitchChange = (e) => {
    const { name, checked } = e.target;
    setUserDetails({ ...userDetails, [name]: checked });
  };

  const handleConsultantTypeChange = (event) => {
    setSelectedType(event.target.value);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      let obj_req = {};
      if (selectedType !== "Select Officer Type") {
        obj_req["officer_details"] = {
          ConsultationTypeID: selectedType,
        };
      }
      obj_req["userData"] = { isActive: userDetails?.isActive };
      obj_req["userId"] = userDetails?._id;
      await fetchData("/api/v1/users/update-user", "PATCH", obj_req);
      console.log("Updated data:", userDetails);
    } catch (error) {
      console.error("Failed to save user details:", error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? "" : date.toLocaleString();
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Paper sx={{ padding: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4} textAlign="center">
            <Avatar
              alt={userDetails?.name}
              src={userDetails?.avatar}
              sx={{ width: 120, height: 120, margin: "auto" }}
            />
            <Typography variant="h6" sx={{ marginTop: 2 }}>
              {userDetails?.name}
            </Typography>
          </Grid>
          <Grid item xs={12} md={8}>
            <Tabs
              value={value}
              onChange={handleTabChange}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              sx={{ marginBottom: 3 }}
            >
              <Tab label="Profile" />
              <Tab label="Transactions" />
              <Tab label="Chats" />
              <Tab label="Consultations" />
              <Tab label="Wallet" />
            </Tabs>
            {value === 0 && (
              <Box>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body1">
                      <strong>Email:</strong> {userDetails?.email}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body1">
                      <strong>Login Time:</strong>{" "}
                      {formatDate(userDetails?.loginTimeDate) || ""}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body1">
                      <strong>Role:</strong> {userDetails?.userRoleId?.UserType}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body1">
                      <strong>Logout Time:</strong>{" "}
                      {formatDate(userDetails?.logoutTimeDate) || ""}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body1">
                      <strong>Wallet Balance:</strong> ₹
                      {userDetails?.wallet || "0"}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body1">
                      <strong>Last Updated:</strong>{" "}
                      {new Date(userDetails?.updatedAt).toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body1">
                      <strong>Mobile:</strong> {userDetails?.mobile}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <strong>Active Status:</strong>
                    <FormControlLabel
                      labelPlacement="start"
                      control={
                        <Switch
                          checked={userDetails?.isActive || false}
                          onChange={handleSwitchChange}
                          name="isActive"
                          sx={{
                            "& .MuiSwitch-switchBase.Mui-checked": {
                              color: "green",
                              "&:hover": {
                                backgroundColor: "rgba(0, 128, 0, 0.08)",
                              },
                            },
                            "& .MuiSwitch-switchBase": {
                              color: "red",
                              "&:hover": {
                                backgroundColor: "rgba(255, 0, 0, 0.08)",
                              },
                            },
                            "& .MuiSwitch-track": {
                              backgroundColor: "red",
                            },
                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                              {
                                backgroundColor: "green",
                              },
                          }}
                        />
                      }
                      // label="Active"
                    />
                  </Grid>
                  {userDetails?.userRoleId?.UserType === "Officer" && (
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body1">
                        <strong>Consultant Type:</strong>
                      </Typography>
                      <Select
                        fullWidth
                        name="consultantTypeName"
                        value={selectedType}
                        onChange={handleConsultantTypeChange}
                        sx={{ minWidth: 200 }}
                        className="scrolling-touch"
                      >
                        <MenuItem value="Select Officer Type">
                          Select Officer Type
                        </MenuItem>
                        {consultantTypes.map((type, index) => (
                          <MenuItem key={index} value={type._id}>
                            {type.ConsultationTypeName}
                          </MenuItem>
                        ))}
                      </Select>
                    </Grid>
                  )}
                </Grid>
              </Box>
            )}
            {value === 1 && (
              <div className=" border p-4 rounded-md">
                <div className=" ">
                  <h2 className=" text-[24px] text-red-600 px-3 text-start font-semibold pb-2">
                    Wallet Transactions:{" "}
                    <span className="text-gray-900">
                      {userDetails.walletTransactions.length || 0}
                    </span>
                  </h2>
                  <div className="max-h-[350px] overflow-y-auto">
                    {userDetails.walletTransactions &&
                    userDetails.walletTransactions.length > 0 ? (
                      userDetails.walletTransactions.map(
                        (transaction, index) => (
                          <div
                            key={transaction._id}
                            className="mb-4 p-2 border-b rounded "
                          >
                            <p>
                              <strong>Transaction: {index + 1}</strong>
                            </p>
                            <p>
                              <span className="text-md font-semibold">
                                Amount:{" "}
                              </span>
                              {transaction.amount}
                            </p>
                            <p>
                              <span className="text-md font-semibold">
                                Type:
                              </span>{" "}
                              {transaction.type}
                            </p>
                            <p>
                              <span className="text-md font-semibold">
                                Amount Source:{" "}
                              </span>
                              <span
                                className={
                                  transaction.description
                                    ? "text-green-600"
                                    : "text-gray-800"
                                }
                              >
                                {transaction.description || "Wallet"}
                              </span>
                            </p>
                            <p>
                              <span className="text-md font-semibold">
                                Date:{" "}
                              </span>
                              {new Date(transaction.date).toLocaleDateString()}
                            </p>
                          </div>
                        )
                      )
                    ) : (
                      <p className="text-center">No transactions available.</p>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-[24px] text-red-600 p-5 text-start font-semibold">
                    Total Transactions:{" "}
                    <span className="text-red-900">
                      {userDetails.transactions?.length || 0}
                    </span>
                  </p>
                </div>
              </div>
            )}

            {value === 2 && (
              <div className="flex-1 p-4 rounded-md">
                <div>
                  <h2 className="text-[24px] text-red-600 px-3 text-start font-semibold pb-2">
                    Total Chats:{" "}
                    <span className="text-gray-900">
                      {userDetails.chats?.length || 0}
                    </span>
                  </h2>

                  <p>
                    {userDetails.chats.map((chat, index) => {
                      <p key={chat.id}></p>;
                    })}
                  </p>
                </div>
              </div>
            )}

            {value === 3 && (
              <div className="flex-1 p-4 items-center">
                <div>
                  <h2 className="text-[24px] text-red-600 px-3 text-start font-semibold pb-2">
                    Total Consultant:{" "}
                    <span className="text-gray-900">
                      {userDetails.consultations?.length || 0}
                    </span>
                  </h2>
                </div>
              </div>
            )}

            {value === 4 && (
              <div className="flex-1 p-4 items-center">
                <div>
                  <h2 className="text-[24px] text-red-600 px-3 text-start font-semibold pb-2">
                    Wallet Balance:{" "}
                    <span className="text-gray-900">
                      ₹<span className="pl-1">{userDetails.wallet || 0}</span>
                    </span>
                  </h2>
                </div>
              </div>
            )}
          </Grid>
        </Grid>
        <Divider sx={{ my: 3 }} />
        {value === 0 && (
          <Box sx={{ textAlign: "right", marginTop: 3 }}>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Save
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
