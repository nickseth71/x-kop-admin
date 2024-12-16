import React, { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { getAbsenseOfficers } from "../api";

const OfficerAbsence = () => {
  const [absenceOfficers, setAbsenceOfficers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAbsenseOfficers();
        console.log("API Response:", response);

        const officersArray = response.data.data; 

        if (Array.isArray(officersArray)) {
          const formattedData = officersArray.map((item) => ({
            id: item._id,
            name: item.officer?.name || "N/A",
            mobile: item.officer?.mobile || "N/A",
            reason: item.reason || "No Reason Provided",
            requestDate:item.requestDate || "NA",
            fromDate: item.fromDate || "N/A",
            tillDate: item.untilDate || "N/A",
            status: item.status || "Pending",
          })) .filter((item) => {
           
            const currentDate = new Date();
            const tillDate = new Date(item.tillDate);
            return tillDate >= currentDate; 
          });;

          setAbsenceOfficers(formattedData);
        } else {
          console.error("API response is not an array:", officersArray);
          setAbsenceOfficers([]);
        }
      } catch (error) {
        console.error("Error fetching absence officers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const columns = [
    {
      field: "name",
      headerName: "Officer Name",
      width: 200,
    },
    {
      field: "mobile",
      headerName: "Mobile",
      width: 150,
    },
    {
      field: "reason",
      headerName: "Reason",
      width: 200,
      renderCell: (params) => (
        <span style={{ color:"black"}}>
          {params.value}
        </span>
      ),
    },
    {
        field: "requestDate",
        headerName: "Requested-Date",
        width: 200,
        renderCell: (params) => (
          <span style={{ color:"black"}}>
            {params.value}
          </span>
        ),
      },
    {
        field: "fromDate", 
        headerName: "From Date",
        width: 200,
        renderCell: (params) => {
          const formatDate = (dateString) => {
            const date = new Date(dateString);
            const day = String(date.getDate()).padStart(2, "0");
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const year = String(date.getFullYear()).slice(-2); 
            return `${day}-${month}-${year}`;
          };
      
          return (
            <span style={{ color: "blue" }}>
              {params.value !== "N/A" ? formatDate(params.value) : "N/A"}
            </span>
          );
        },
      },
      
    {
        field: "tillDate",
        headerName: "Till Date",
        width: 200,
        renderCell: (params) => {
          const formatDate = (dateString) => {
            if (dateString === "N/A") return "N/A";
            const date = new Date(dateString);
            return `${date.getDate().toString().padStart(2, '0')}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getFullYear().toString().slice(-2)}`;
          };
      
          return (
            <span style={{ color: "blue" }}>
              {formatDate(params.value)}
            </span>
          );
        },
      },
    {
        field: "status",
        headerName: "Status",
        width: 150,
        renderCell: (params) => {
          let color = "black"; 
          if (params.value === "Accepted") {
            color = "green";
          } else if (params.value === "Pending") {
            color = "orange";
          } else if (params.value === "Rejected") {
            color = "red";
          }
      
          return (
            <div style={{ color }}>
              {params.value}
            </div>
          );
        },
      },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      renderCell: (params) => (
        <Button
          variant="outlined"
          color="success"
          onClick={() => console.log("Edit row:", params.row)}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <Box style={{ height: 500, width: "100%" }}>
      <DataGrid
        rows={absenceOfficers}
        loading={loading}
        columns={columns}
        pageSize={5}
        rowsPerPageOptions={[5, 10, 15]}
        getRowId={(row) => row.id}
      />
    </Box>
  );
};

export default OfficerAbsence;
