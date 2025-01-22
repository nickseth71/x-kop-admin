// import * as React from 'react';
// import { useState, useEffect } from 'react';
// import { 
//   Button, Dialog, ListItemText, ListItemButton, List, Divider, AppBar, 
//   Toolbar, IconButton, Typography, TextField, Switch, Accordion, 
//   AccordionSummary, AccordionDetails, FormControlLabel, Select, MenuItem 
// } from '@mui/material';
// import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import CloseIcon from '@mui/icons-material/Close';
// import Slide from '@mui/material/Slide';
// import useHttpRequest from '../hooks/useHttpRequest';

// const Transition = React.forwardRef(function Transition(props, ref) {
//   return <Slide direction="up" ref={ref} {...props} />;
// });

// export default function FullScreenDialog({ openUserDetailModal, setToggleUserDetailModal, userData, consultantTypes }) {
//   const { data, fetchData } = useHttpRequest();
//   const [userDetails, setUserDetails] = useState(userData);

//   useEffect(() => {
//     setUserDetails(userData);
//   }, [userData]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setUserDetails({ ...userDetails, [name]: value });
//   };

//   const handleSwitchChange = (e) => {
//     const { name, checked } = e.target;
//     setUserDetails({ ...userDetails, [name]: checked });
//   };

//   const handleConsultantTypeChange = (event) => {
//     const { value } = event.target;

// console.log("check ===",value)
//     setUserDetails({ ...userDetails, consultantTypeName: value });
//   };

//   const handleSave = async (e) => {
//     e.preventDefault();
//     try {
//       if (!data) {
//         // await fetchData('/api/v1/users/update-user', 'PATCH', userDetails);
//         console.log('Updated data:', );
//       }
//       setToggleUserDetailModal(false);
//     } catch (error) {
//       console.error("Failed to save user details:", error);
//     }
//   };

//   useEffect(() => {
//     if (data) {
//       setUserDetails({ ...userDetails, ...data });
//     }
//   }, [data]);

//   const formatDate = (dateString) => {
//     if (!dateString) return '';
//     const date = new Date(dateString);
//     if (isNaN(date)) return '';
//     return date.toLocaleString('en-US', {
//       weekday: 'short',
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: 'numeric',
//       minute: 'numeric',
//       second: 'numeric',
//     });
//   };

//   const renderAccordionSection = (sectionTitle, dataArray) => (
//     <Accordion>
//       <AccordionSummary
//         expandIcon={<ExpandMoreIcon />}
//         aria-controls={`${sectionTitle}-content`}
//         id={`${sectionTitle}-header`}
//       >
//         <Typography>{sectionTitle}</Typography>
//       </AccordionSummary>
//       <AccordionDetails>
//         {dataArray && dataArray.length > 0 ? (
//           dataArray.map((item, index) => (
//             <div key={index}>
//               <Typography variant="body1"><strong>Amount:</strong> {item.amount}</Typography>
//               <Typography variant="body1"><strong>Type:</strong> {item.type}</Typography>
//               <Typography variant="body1"><strong>Description:</strong> {item.description}</Typography>
//               <Divider sx={{ my: 2 }} />
//             </div>
//           ))
//         ) : (
//           <Typography>No data available</Typography>
//         )}
//       </AccordionDetails>
//     </Accordion>
//   );

//   return (
//     <React.Fragment>
//       <Dialog
//         fullScreen
//         open={openUserDetailModal}
//         onClose={() => setToggleUserDetailModal(false)}
//         TransitionComponent={Transition}
//       >
//         <AppBar sx={{ position: 'relative' }}>
//           <Toolbar>
//             <IconButton
//               edge="start"
//               color="inherit"
//               onClick={() => setToggleUserDetailModal(false)}
//               aria-label="close"
//             >
//               <CloseIcon />
//             </IconButton>
//             <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
//               User Details
//             </Typography>
//             <Button autoFocus color="inherit" onClick={handleSave}>
//               Save
//             </Button>
//           </Toolbar>
//         </AppBar>
//         <List>
//           <ListItemButton>
//             <TextField
//               label="Name"
//               fullWidth
//               name="name"
//               value={userDetails?.name || ''}
//               onChange={handleInputChange}
//               InputProps={{
//                 readOnly: true,
//               }}
//             />
//           </ListItemButton>
//           <Divider />
//           <ListItemButton>
//             <TextField
//               label="Email"
//               fullWidth
//               name="email"
//               value={userDetails?.email || ''}
//               onChange={handleInputChange}
//               InputProps={{
//                 readOnly: true,
//               }}
//             />
//           {  console.log("user details==>",userDetails)}
//           </ListItemButton>
//           <Divider />
//           <ListItemButton>
//             <TextField
//               label="Mobile"
//               fullWidth
//               name="mobile"
//               value={userDetails?.mobile || ''}
//               onChange={handleInputChange}
//               InputProps={{
//                 readOnly: true,
//               }}
//             />
//           </ListItemButton>
//           <Divider />
//           <ListItemButton>
//             <TextField
//               label="Wallet"
//               fullWidth
//               name="wallet"
//               value={userDetails?.wallet || ''}
//               InputProps={{
//                 readOnly: true,
//               }}
//             />
//           </ListItemButton>
//           <Divider />
//           <ListItemButton>
//             <TextField
//               label="Login Time"
//               fullWidth
//               name="loginTimeDate"
//               value={formatDate(userDetails?.loginTimeDate)}
//               InputProps={{
//                 readOnly: true,
//               }}
//             />
//           </ListItemButton>
//           <Divider />
//           <ListItemButton>
//             <TextField
//               label="Logout Time"
//               fullWidth
//               name="logoutTimeDate"
//               value={formatDate(userDetails?.logoutTimeDate)}
//               InputProps={{
//                 readOnly: true,
//               }}
//             />
//           </ListItemButton>
//           <Divider />
//           {userDetails?.role?.UserType === "Officer" && (
//             <>
//               <ListItemButton>
//                 <Select
//                   label="Consultant Type"
//                   fullWidth
//                   name="consultantTypeName"
//                   value={userDetails?.consultantTypeName || ''}
//                   onChange={handleConsultantTypeChange}
//                 >
//                   <MenuItem value="Select Officer Type">Select Officer Type</MenuItem>
//                   {consultantTypes.map((type, index) => (
//                     <MenuItem key={index} value={type._id}>
//                       {type.ConsultationTypeName}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </ListItemButton>
//               <Divider />
//             </>
//           )}
//           <ListItemButton>
//             <FormControlLabel
//               control={
//                 <Switch
//                   checked={userDetails?.isActive || false}
//                   onChange={handleSwitchChange}
//                   name="isActive"
//                 />
//               }
//               label="Active"
//             />
//           </ListItemButton>
//           <Divider />
//           <ListItemButton>
//             <FormControlLabel
//               control={
//                 <Switch
//                   checked={userDetails?.isOnline || false}
//                   onChange={handleSwitchChange}
//                   name="isOnline"
//                 />
//               }
//               label="Online"
//             />
//           </ListItemButton>
//           <Divider />
//           <ListItemButton>
//             <FormControlLabel
//               control={
//                 <Switch
//                   checked={userDetails?.isCalling || false}
//                   onChange={handleSwitchChange}
//                   name="isCalling"
//                 />
//               }
//               label="Calling"
//             />
//           </ListItemButton>
//         </List>
//         <Divider />
//         {renderAccordionSection('Consultations', userDetails?.consultations || [])}
//         {renderAccordionSection('Transactions', userDetails?.transactions || [])}
//         {renderAccordionSection('Chats', userDetails?.chats || [])}
//         {renderAccordionSection('Wallet Transactions', userDetails?.walletTransactions || [])}
//       </Dialog>
//     </React.Fragment>
//   );
// }
