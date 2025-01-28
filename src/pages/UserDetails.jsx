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
  FormControlLabel,
  Switch,
  Select,
  MenuItem,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import useHttpRequest from "../hooks/useHttpRequest";
import { useConsultantType } from "../shared/ConsultantTypeProvider";
import { getConsultations } from "../api";

export default function UserDetails() {
  const { data, fetchData, error, loading } = useHttpRequest();
  const { id } = useParams();
  const [userDetails, setUserDetails] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedType, setSelectedType] = useState("Select Officer Type");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const navigate = useNavigate();
  const { consultantTypes } = useConsultantType();

  useEffect(() => {
    fetchData(`/api/v1/users/singleUser/${id}`, "GET");
  }, [id]);

  useEffect(() => {
    if (data?._id) {
      setUserDetails(data);
      if (data?.officerDetails?.ConsultationTypeID) {
        setSelectedType(data.officerDetails.ConsultationTypeID);
      }
    }
  }, [data]);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSwitchChange = (e) => {
    const { name, checked } = e.target;
    setUserDetails((prev) => ({ ...prev, [name]: checked }));
  };

  const handleConsultantTypeChange = (event) => {
    setSelectedType(event.target.value);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const updateData = {
        userId: userDetails?._id,
        userData: { isActive: userDetails?.isActive },
        ...(selectedType !== "Select Officer Type" && {
          officer_details: { ConsultationTypeID: selectedType },
        }),
      };

      await fetchData("/api/v1/users/update-user", "PATCH", updateData);
      setSnackbarMessage("User details updated successfully!");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
    } catch (error) {
      setSnackbarMessage("Failed to update user details.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      console.error("Error:", error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? "" : date.toLocaleString();
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  if (loading) return <Typography>Loading...</Typography>;
  if (error) return <Typography color="error">Error: {error.message}</Typography>;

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
              value={activeTab}
              onChange={handleTabChange}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              sx={{ marginBottom: 3 }}
            >
              <Tab label="Profile" />
              <Tab label="Transactions" />
              <Tab label="Consultations" />
            </Tabs>

            {activeTab === 0 && (
              <Box>
                <Grid container spacing={2}>
                  {[
                    { label: "Email", value: userDetails?.email },
                    { label: "Login Time", value: formatDate(userDetails?.loginTimeDate) },
                    { label: "Role", value: userDetails?.userRoleId?.UserType },
                    { label: "Logout Time", value: formatDate(userDetails?.logoutTimeDate) },
                    { label: "Wallet Balance", value: `₹${userDetails?.wallet || "0"}` },
                    { label: "Last Updated", value: new Date(userDetails?.updatedAt).toLocaleString() },
                    { label: "Mobile", value: userDetails?.mobile },
                  ].map((item, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <Typography variant="body1">
                        <strong>{item.label}:</strong> {item.value || "N/A"}
                      </Typography>
                    </Grid>
                  ))}

                  <Grid item xs={12} sm={6}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={userDetails?.isActive || false}
                          onChange={handleSwitchChange}
                          name="isActive"
                          color="primary"
                        />
                      }
                      label="Active Status"
                    />
                  </Grid>

                  {userDetails?.userRoleId?.UserType === "Officer" && (
                    <Grid item xs={12} sm={6}>
                      <Typography variant="body1">
                        <strong>Consultant Type:</strong>
                      </Typography>
                      <Select
                        fullWidth
                        value={selectedType}
                        onChange={handleConsultantTypeChange}
                        sx={{ minWidth: 200 }}
                      >
                        <MenuItem value="Select Officer Type">Select Officer Type</MenuItem>
                        {consultantTypes.map((type) => (
                          <MenuItem key={type._id} value={type._id}>
                            {type.ConsultationTypeName}
                          </MenuItem>
                        ))}
                      </Select>
                    </Grid>
                  )}
                </Grid>
                <Box sx={{ textAlign: "right", marginTop: 3 }}>
                  <Button variant="contained" color="primary" onClick={handleSave}>
                    Save
                  </Button>
                </Box>
              </Box>
            )}

            {activeTab === 1 && (
              <Box>
                <Typography variant="h6" sx={{ marginBottom: 2 }}>
                  Wallet Transactions: {userDetails?.walletTransactions?.length || 0}
                </Typography>
                {userDetails?.walletTransactions?.length > 0 ? (
                  userDetails.walletTransactions.map((transaction, index) => (
                    <Box key={transaction._id} sx={{ marginBottom: 2, padding: 2, borderBottom: 1, borderColor: "divider" }}>
                      <Typography><strong>Transaction {index + 1}</strong></Typography>
                      <Typography>Amount: {transaction.amount}</Typography>
                      <Typography>Type: {transaction.type}</Typography>
                      <Typography>Source: {transaction.description || "Wallet"}</Typography>
                      <Typography>Date: {new Date(transaction.date).toLocaleDateString()}</Typography>
                    </Box>
                  ))
                ) : (
                  <Typography>No transactions available.</Typography>
                )}
              </Box>
            )}

            {activeTab === 2 && (
              <Box>
                <Typography variant="h6">
                  Total Consultations: {userDetails?.consultations?.length || 0}
                </Typography>
              </Box>
            )}
          </Grid>
        </Grid>
      </Paper>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbarSeverity}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}