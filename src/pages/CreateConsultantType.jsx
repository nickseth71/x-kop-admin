// src/components/CreateConsultantType.js

import React from 'react';
import { Box, Modal, Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditNoteIcon from "@mui/icons-material/EditNote";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import { useConsultantType } from '../shared/ConsultantTypeProvider';
import { currencySymbol } from "../constant";

function CustomNoRowsOverlay() {
  return (
    <StyledGridOverlay>
      {/* SVG code here */}
      <Box sx={{ mt: 1 }}>No Rows</Box>
    </StyledGridOverlay>
  );
}

function CreateConsultantType() {
  const {
    consultantTypes,
    isModalOpen,
    selectedRow,
    setSelectedRow,
    setIsModalOpen,
    handleEditClick,
    handleDeleteClick,
    handleSave,
  } = useConsultantType();

  return (
    <>
      {/* <Box sx={{ height: 400, width: "100%" ,padding:"20px"}}> */}
    <Box sx={{
    width: "100%",
    height: "calc(100vh - 220px)", // adjust based on your header height
    bgcolor: "white",
    borderRadius: 3,
    boxShadow: 3,
    p: 2,
    overflow: "hidden",
  }}
>
        <DataGrid
          rows={consultantTypes}
          columns={[
            {
              field: "ConsultationTypeName",
              headerName: "Consultant Type Name",
              width: 420,
            },
            {
              field: "FeePerMinute",
              headerName: "Fee Per Minute",
              width: 180,
              renderCell: (params) => (
                <h1 className="px-2">{currencySymbol} {params.value}</h1>
              ),
            },
            // {
            //   field: "IsActive",
            //   headerName: "Status",
            //   width: 220,
            //   renderCell: (params) => (
            //     <FormControlLabel
            //       control={<Switch checked={params.value} disabled />}
            //       label={params.value ? "Active" : "Inactive"}
            //     />
            //   ),
            // },
            {
  field: "IsActive",
  headerName: "Status",
  width: 220,
  renderCell: (params) => (
    <FormControlLabel
      control={
        <Switch
          checked={params.row.IsActive}
          onChange={(e) =>
            handleStatusChange(params.row, e.target.checked)
          }
        />
      }
      label={params.row.IsActive ? "Active" : "Inactive"}
    />
  ),
},
            {
              field: "actions",
              headerName: "Actions",
              width: 240,
              renderCell: (params) => (
                <>
                  <Button
                    variant="outlined"
                    startIcon={<EditNoteIcon />}
                    onClick={() => handleEditClick(params.row)}
                    color="success"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<DeleteIcon />}
                    onClick={() => handleDeleteClick(params.row.id)}
                    color="error"
                  >
                    Delete
                  </Button>
                </>
              ),
            },
          ]}
          pageSize={5}
          noRowsOverlay={<CustomNoRowsOverlay />}
        />
      </Box>
      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box className="bg-slate-100 w-1/3 rounded-xl shadow-2xl relative py-5">
          <h2 className="text-[22px] font-bold text-center">Consultant Type</h2>
          <div
            onClick={() => setIsModalOpen(false)}
            className="absolute top-2 right-2 h-10 w-10 flex justify-center items-center cursor-pointer text-white rounded-full bg-red-700 shadow-2xl hover:shadow-sm hover:bg-red-600"
          >
            X
          </div>
          <Box className="px-10 py-5 mx-2">
            <input
              type="text"
              placeholder="Enter Consultant Type Name"
              className="w-[60%] px-3 py-2 rounded-lg border border-red-600"
              value={selectedRow ? selectedRow.ConsultationTypeName : ""}
              onChange={(e) =>
                setSelectedRow({
                  ...selectedRow,
                  ConsultationTypeName: e.target.value,
                })
              }
            />
            <Box className="py-5">
              <input
                type="text"
                placeholder="Enter Consultant Fee Per Min"
                className="w-[60%] px-3 py-2 rounded-lg border border-red-600"
                value={selectedRow ? selectedRow.FeePerMinute : ""}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setSelectedRow({
                      ...selectedRow,
                      FeePerMinute: value,
                    });
                  }
                }}
              />
            </Box>
            {selectedRow && (
              <Box>
                <FormControlLabel
                  control={
                    <Switch
                      checked={selectedRow.IsActive}
                      onChange={(e) =>
                        setSelectedRow({
                          ...selectedRow,
                          IsActive: e.target.checked,
                        })
                      }
                    />
                  }
                  label="Status"
                />
              </Box>
            )}
          </Box>
          <Box className="flex justify-end gap-2 mr-5">
            <Button variant="outlined" color="success" onClick={handleSave}>
              Save
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Modal>

      <Fab
        sx={{
          position: "fixed",
          bottom: 16,
          right: 16,
        }}
        aria-label={"Add"}
        color={"primary"}
        onClick={() => {
          setSelectedRow(null);
          setIsModalOpen(true);
        }}
      >
        <AddIcon />
      </Fab>
    </>
  );
}

export default CreateConsultantType;
