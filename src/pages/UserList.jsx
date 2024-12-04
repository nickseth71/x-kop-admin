// import React, { useEffect, useState } from 'react';
// import { useUserList } from '../shared/UserListProvider';
// import { DataGrid } from "@mui/x-data-grid";
// import EditNoteIcon from "@mui/icons-material/EditNote";
// import FormControlLabel from "@mui/material/FormControlLabel";
// import Switch from "@mui/material/Switch";
// import { Box, Button } from "@mui/material";

// function UserList() {
//   const { userList, fetchAllUser } = useUserList();
//   const [users, setUsers] = useState([]);
//   const [totalUsers, setTotalUsers] = useState(0);
//   const [paginationModel, setPaginationModel] = useState({
//     pageSize: 5,
//     page: 1,
//   });

//   useEffect(() => {
//     fetchAllUser(paginationModel.pageSize, paginationModel.page);
//   }, [paginationModel]);

//   useEffect(() => {
//     console.log("check user all list===>");
//   }, []);

//   useEffect(() => {
//     if (userList?.users) {
//       // Filter out users with Admin role
//       const filteredUsers = userList.users
//         .filter((item) => item.role.UserType !== "Admin")
//         .map((item) => ({ ...item, id: item._id }));

//       setUsers(filteredUsers);
//       setTotalUsers(filteredUsers.length);  // Update the totalUsers count based on filtered list
//     }
//   }, [userList]);

//   function CustomNoRowsOverlay() {
//     return (
//       <Box
//         sx={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           height: '100%',
//           flexDirection: 'column',
//         }}
//       >
//         <svg
//           style={{ flexShrink: 0 }}
//           width="240"
//           height="200"
//           viewBox="0 0 184 152"
//           aria-hidden
//           focusable="false"
//         >
//           {/* SVG content here */}
//         </svg>
//         <Box sx={{ mt: 1 }}>No Rows</Box>
//       </Box>
//     );
//   }

//   return (
//     <Box>
//       {console.log(userList)}
//       <DataGrid
//         className="m-10"
//         rows={users}
//         columns={[
//           {
//             field: "name",
//             headerName: "User Name",
//             width: 200,
//           },
//           {
//             field: "mobile",
//             headerName: "Mobile",
//             width: 200,
//           },
//           {
//             field: "isOnline",
//             headerName: "Online",
//             width: 200,
//             renderCell: (params) => (
//               <span>{params.value ? "Online" : "Offline"}</span>
//             ),
//           },
//           {
//             field: "isActive",
//             headerName: "Status",
//             width: 200,
//             renderCell: (params) => (
//               <FormControlLabel
//                 control={<Switch checked={params.value} disabled />}
//                 label={params.value ? "Active" : "Inactive"}
//               />
//             ),
//           },
//           {
//             field: "actions",
//             headerName: "Actions",
//             width: 250,
//             renderCell: (params) => (
//               <Button
//                 variant="outlined"
//                 startIcon={<EditNoteIcon />}
//                 onClick={() => {}}
//                 color="success"
//               >
//                 Edit
//               </Button>
//             ),
//           },
//         ]}
//         loading={!userList}
//         pageSizeOptions={[5, 10, 25, 50]}
//         paginationModel={paginationModel}
//         rowCount={totalUsers}
//         paginationMode="server"
//         onPaginationModelChange={setPaginationModel}
//         components={{
//           NoRowsOverlay: CustomNoRowsOverlay,
//         }}
//       />
//     </Box>
//   );
// }

// export default UserList;

import React, { useEffect, useState } from "react";
import { useUserList } from "../shared/UserListProvider";
import { DataGrid } from "@mui/x-data-grid";
import EditNoteIcon from "@mui/icons-material/EditNote";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import { Box, Button } from "@mui/material";
import FullScreenDialog from "../components/userDialog";
import { useConsultantType } from "../shared/ConsultantTypeProvider";
import { useNavigate } from "react-router-dom";

function UserList() {
  const { userList, fetchAllUser } = useUserList();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null); // Track selected user
  const [openModal, setOpenModal] = useState(false);
  const [totalUsers, setTotalUsers] = useState(0);
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 10,
    page: 1,
  });

  const { consultantTypes } = useConsultantType();
  useEffect(() => {
    fetchAllUser(paginationModel.pageSize, paginationModel.page);
  }, [paginationModel]);

  useEffect(() => {
    if (userList?.users) {
      // Filter out users with Admin role
      const filteredUsers = userList.users
        .filter((item) => item.role.UserType !== "Admin")
        .map((item) => ({ ...item, id: item._id }));

      setUsers(filteredUsers);
      setTotalUsers(filteredUsers.length); // Update the totalUsers count based on filtered list
    }
  }, [userList]);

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
        <svg
          style={{ flexShrink: 0 }}
          width="240"
          height="200"
          viewBox="0 0 184 152"
          aria-hidden
          focusable="false"
        >
          {/* SVG content here */}
        </svg>
        <Box sx={{ mt: 1 }}>No Rows</Box>
      </Box>
    );
  }

  const handleUserDetailModal = (user = null) => {
    setSelectedUser(user);
    console.log("check user datatj click", user);
    navigate("/user-details/" + user._id);
    // setOpenModal(!openModal);
  };

  const handleRowSelection = (ids) => {
    const selectedId = ids[0]; // Assuming single row selection
    const user = users.find((user) => user._id === selectedId);
    if (user) {
      handleUserDetailModal(user);
    }
  };

  return (
    <Box>
      {/* <FullScreenDialog
        openUserDetailModal={openModal}
        setToggleUserDetailModal={() => handleUserDetailModal()}
        userData={selectedUser}
        consultantTypes={consultantTypes}
      /> */}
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
            renderCell: (params) => <span>{params.row.role.UserType}</span>,
          },
          {
            field: "isOnline",
            headerName: "Online",
            width: 200,
            renderCell: (params) => (
              <span style={{ color: params.value ? "green" : "red" }}>
                {params.value ? "Online" : "Offline"}
              </span>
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
                onClick={() => handleUserDetailModal(params.row)}
                color="success"
              >
                Edit
              </Button>
            ),
          },
        ]}
        loading={!userList}
        pageSizeOptions={[5, 10, 25, 50]}
        paginationModel={paginationModel}
        rowCount={totalUsers}
        paginationMode="server"
        onPaginationModelChange={setPaginationModel}
        // onRowSelectionModelChange={handleRowSelection}
        components={{
          NoRowsOverlay: CustomNoRowsOverlay,
        }}
      />
    </Box>
  );
}

export default UserList;
