import React, { useEffect } from "react";
import { Dialog, DialogContent, DialogTitle, Box, CircularProgress } from '@material-ui/core';


const WeldProcsOutOfDate = ({openWeldProcs, handleSubmit, xref}) => {
  
  // After a delay of 5 seconds this dialog will cause the page to refresh
  useEffect(() => {
    setTimeout(()=>{handleSubmit(xref)}, 5000);
  }, []);

  return (
    <>  
      <Dialog
        open={openWeldProcs}
        >
        <DialogTitle>Weld Procedures are out of date. The page will now refresh and update procedures.</DialogTitle>
        <DialogContent>
            <Box display="flex" justifyContent="center" style={{ marginBottom: 10 }}>
            <CircularProgress style={{ color: "#3498db" }} />
            </Box>
        </DialogContent>
        </Dialog>

      ) 
        
    </>
  );
};

export default WeldProcsOutOfDate;
