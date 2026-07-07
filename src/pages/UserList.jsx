import React, { useEffect, useState } from "react";
import { useUserList } from "../shared/UserListProvider";
import { DataGrid } from "@mui/x-data-grid";
import EditNoteIcon from "@mui/icons-material/EditNote";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import { Box, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";

function UserList() {
  const { userList, fetchAllUser } = useUserList();
  const [users, setUsers] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [search, setSearch] = useState("");
  const [filteredRows, setFilteredRows] = useState([]);
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 10,
    page: 0,
  });

  const navigate = useNavigate();
  // seach button
  const handleSearch = () => {
  const searchText = search.trim().toLowerCase();

  if (!searchText) {
    setFilteredRows(users);
    return;
  }

  const result = users.filter((user) =>
    user.name?.toLowerCase().includes(searchText) ||
    user.mobile?.includes(searchText)
  );

  setFilteredRows(result);
};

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
     
  
      // Update totalUsers to reflect the number of filtered users
      // setTotalUsers(filteredUsers.length);
       setUsers(filteredUsers);
      setTotalUsers(userList.totalUsers);
      setFilteredRows(filteredUsers);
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
  const filteredUsers = users.filter((user) => {
  const searchText = search.toLowerCase();

  return (
    user.name?.toLowerCase().includes(searchText) ||
    user.mobile?.toLowerCase().includes(searchText)
  );
});
  return (
    
    <Box
  sx={{
    width: "100%",
    height: "80%",
  }}
>
  {/* for search bar */}
  <Box
      sx={{
        mb: 2,
        width: 400,
      }}
      
    >
      <TextField
        fullWidth
        placeholder="Search by name or mobile..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
    </Box>
    


  <DataGrid
    rows={filteredUsers}
    columns={[
  {
    field: "name",
    headerName: "User Name",
    flex: 1,
    minWidth: 180,
  },
  {
    field: "mobile",
    headerName: "Mobile",
    flex: 1,
    minWidth: 170,
  },
  {
    field: "role",
    headerName: "Role",
    flex: 1,
    minWidth: 150,
    renderCell: (params) => (
      <span>{params.value?.UserType || "NA"}</span>
    ),
  },
  {
    field: "isOnline",
    headerName: "Online",
    flex: 1,
    minWidth: 150,
    renderCell: (params) => (
      <span>{params.value ? "Online" : "Offline"}</span>
    ),
  },
  {
    field: "isActive",
    headerName: "Status",
    flex: 1,
    minWidth: 180,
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
    flex: 1,
    minWidth: 170,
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
    sx={{
      width: "100%",
      height: "100%"
    }}
  />
</Box>
  );
}

export default UserList;
