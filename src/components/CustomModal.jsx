import React from 'react'

function CustomModal({children,isModalOpen,setIsModalOpen}) {
  return (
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
            {children}
        </Box>
      </Modal>
  )
}

export default CustomModal;
