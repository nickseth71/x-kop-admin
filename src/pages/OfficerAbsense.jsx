import React, { useEffect, useState } from "react";
import { Box, Button, MenuItem, Select } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import {
  getAbsenseOfficers,
  deleteAbsenseOfficer,
  removeAbsenseFromOfficer,
  updateAbsenseStatus,
} from "../api";

const OfficerAbsence = () => {
  const [absenceOfficers, setAbsenceOfficers] = useState([]);
  const [loading, setLoading] = useState(true);

  const formatDate = (dateString) => {
    if (!dateString || dateString === "N/A") return "N/A";
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = String(date.getFullYear()).slice(-2);
    return `${day}-${month}-${year}`;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAbsenseOfficers();
        const officersArray = response.data.data || [];
        const currentDate = new Date();
        const validAbsences = [];

        for (const item of officersArray) {
          const tillDate = new Date(item.untilDate);
          if (tillDate < currentDate) {
            try {
              await deleteAbsenseOfficer(item._id);
              if (item.officer?._id) {
                await removeAbsenseFromOfficer(item.officer._id, item._id);
              }
            } catch (deleteError) {
              console.error(
                "Failed to delete absence with ID:",
                item._id,
                deleteError
              );
            }
          } else {
            validAbsences.push({
              id: item._id,
              officerId: item.officer?._id || null,
              name: item.officer?.name || "N/A",
              mobile: item.officer?.mobile || "N/A",
              reason: item.reason || "No Reason Provided",
              requestDate: formatDate(item.requestDate),
              fromDate: formatDate(item.fromDate),
              tillDate: formatDate(item.untilDate),
              status: item.status || "Pending",
            });
          }
        }
        setAbsenceOfficers(validAbsences);
      } catch (error) {
        console.error("Error fetching absence officers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await updateAbsenseStatus(id, { status: newStatus });
      setAbsenceOfficers((prev) =>
        prev.map((officer) =>
          officer.id === id ? { ...officer, status: newStatus } : officer
        )
      );
      console.log("Status updated successfully");
    } catch (error) {
      console.error(
        "Failed to update status:",
        error.response?.data || error.message
      );
    }
  };

  const columns = [
    { field: "name", headerName: "Officer Name", width: 180 },
    { field: "mobile", headerName: "Mobile", width: 150 },
    {
      field: "reason",
      headerName: "Reason",
      width: 180,
      renderCell: (params) => (
        <span style={{ color: "black" }}>{params.value}</span>
      ),
    },
    { field: "requestDate", headerName: "Requested Date", width: 180 },
    { field: "fromDate", headerName: "From Date", width: 180 },
    { field: "tillDate", headerName: "Till Date", width: 180 },
    {
      field: "status",
      headerName: "Status",
      width: 180,
      renderCell: (params) => {
        return (
          <Select
            value={params.value}
            onChange={(e) => handleStatusUpdate(params.row.id, e.target.value)}
            sx={{
              border: "none",
              outline: "none",
              boxShadow: "none",
              width: "100%",  // Makes the select box responsive within the grid
            }}
          >
            <MenuItem className="border-none outline-none" value="Approved">
              Accepted
            </MenuItem>
            <MenuItem className="border-none outline-none" value="Pending">
              Pending
            </MenuItem>
            <MenuItem className="border-none outline-none" value="Rejected">
              Rejected
            </MenuItem>
          </Select>
        );
      },
    },
  ];

  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
        paddingLeft: { xs: "5px", sm: "10px", md: "20px" },  // Adjust padding for different screen sizes
        paddingRight: { xs: "5px", sm: "10px", md: "20px" },
      }}
    >
      <DataGrid
        rows={absenceOfficers}
        loading={loading}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5, 10, 15]}
        getRowId={(row) => row.id}
        sx={{
          width: "100%",  // Ensure the DataGrid takes up full width
          maxWidth: "1200px",  // Max width for large screens
          margin: "0 auto",  // Center the grid horizontally
        }}
      />
    </Box>
  );
};

export default OfficerAbsence;
