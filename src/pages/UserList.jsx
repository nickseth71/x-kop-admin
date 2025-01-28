import React, { useEffect, useState } from "react";
import { useUserList } from "../shared/UserListProvider";
import { DataGrid } from "@mui/x-data-grid";
import EditNoteIcon from "@mui/icons-material/EditNote";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import { Box, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

function UserList() {
  const { userList, fetchAllUser } = useUserList();
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 5,
    page: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    console.log(
      "Fetching users for current pagination model:",
      paginationModel
    );
    fetchAllUser(paginationModel.pageSize, paginationModel.page + 1);
  }, [paginationModel]);

  useEffect(() => {
    if (userList?.users) {
      console.log("User list before filtering:", userList);
  
      const filteredUsers = userList.users
        .filter((item) => item.role?.UserType !== "Admin")
        .map((item) => ({ ...item, id: item._id }));
  
      console.log("Filtered users:", filteredUsers);
      setUsers(filteredUsers);
  
      // Update totalUsers to reflect the number of filtered users
      setTotalUsers(filteredUsers.length);
    }
  }, [userList]);

  // Log totalUsers after it's updated
  useEffect(() => {
    console.log("Total users ===>", totalUsers);
  }, [totalUsers]);

  const handleRefresh = () => {
    console.log("Refresh button clicked!");
    sessionStorage.removeItem("userList");
    fetchAllUser(paginationModel.pageSize, paginationModel.page + 1);
  };

  function CustomNoRowsOverlay() {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          flexDirection: "column",
        }}
      >
        <Box sx={{ mt: 1 }}>No Rows</Box>
      </Box>
    );
  }

  return (
    <Box>
      <Stack
        direction="row"
        spacing={2}
        justifyContent="flex-end"
        my={2}
        mr={6}
      >
        <Button variant="contained" color="error" onClick={handleRefresh}>
          Refresh
        </Button>
      </Stack>
      <DataGrid
        className="m-10"
        rows={users}
        columns={[
          {
            field: "name",
            headerName: "User Name",
            width: 200,
          },
          {
            field: "mobile",
            headerName: "Mobile",
            width: 200,
          },
          {
            field: "role",
            headerName: "Role",
            width: 200,
            renderCell: (params) => (
              <span>{params.value?.UserType || "NA"}</span>
            ),
          },
          {
            field: "isOnline",
            headerName: "Online",
            width: 200,
            renderCell: (params) => (
              <span>{params.value ? "Online" : "Offline"}</span>
            ),
          },
          {
            field: "isActive",
            headerName: "Status",
            width: 200,
            renderCell: (params) => (
              <FormControlLabel
                control={<Switch checked={params.value} disabled />}
                label={params.value ? "Active" : "Inactive"}
              />
            ),
          },
          {
            field: "actions",
            headerName: "Actions",
            width: 250,
            renderCell: (params) => (
              <Button
                variant="outlined"
                startIcon={<EditNoteIcon />}
                onClick={() => navigate(`/user-details/${params.row.id}`)}
                color="success"
              >
                Edit
              </Button>
            ),
          },
        ]}
        loading={userList === null}
        pageSizeOptions={[5, 10, 25, 50]}
        paginationModel={paginationModel}
        rowCount={totalUsers}
        paginationMode="server"
        onPaginationModelChange={setPaginationModel}
        components={{
          NoRowsOverlay: CustomNoRowsOverlay,
        }}
      />
    </Box>
  );
}

export default UserList;
