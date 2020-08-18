import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import SupervisorAccount from "@material-ui/icons/SupervisorAccount";
import React, { useState } from "react";
import AdminUpdateSignatures from "./AdminUpdateSignatures";
import ReviewAndSubmitPrevsAndKicks from "./ReviewAndSubmitPrevsAndKicks";

const useStyles = makeStyles(theme => ({
  buttonColor: {
    color: "#3498db !important"
  },
  root: {
    "& .MuiTextField-root": {
      margin: theme.spacing(1),
      width: "1000px"
    }
  }
}));

const AdminUpdateUI = ({ xref, xrefSequence, processType, currentRouting }) => {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const [kickedRecords, setKickRecords] = React.useState([]);
  const [prevRecords, setPrevRecords] = React.useState([]);

  const updateRecordToPrev = rowData => {
    //Remove or filter out this record if it is in the  kicks list
    const updatedKickList = kickedRecords.filter(
      kickRecord => kickRecord.key !== rowData.key
    );

    setKickRecords(updatedKickList);

    setPrevRecords([...prevRecords, rowData]);
  };

  const updateRecordToKick = rowData => {
    //Remove or filter out this record if it is in the  prevs list
    const updatedPrevList = prevRecords.filter(
      prevRecord => prevRecord.key !== rowData.key
    );

    setPrevRecords(updatedPrevList);

    setKickRecords([...kickedRecords, rowData]);
  };

  const updateIgnoreRecord = rowData => {
    //Remove or filter out this record if it is in the  prevs list
    const updatedPrevList = prevRecords.filter(
      prevRecord => prevRecord.key !== rowData.key
    );

    setPrevRecords(updatedPrevList);

    //Remove or filter out this record if it is in the  kicks list
    const updatedKickList = kickedRecords.filter(
      kickRecord => kickRecord.key !== rowData.key
    );

    setKickRecords(updatedKickList);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    //If User chooses to exit Admin Update Dialog page then we need to reset all kick and prev selections back to empty
    setKickRecords([]);
    setPrevRecords([]);

    setOpen(false);
  };

  return (
    <>
      <SupervisorAccount
        onClick={handleClickOpen}
      />

      <Dialog
        // fullScreen
        fullWidth={true}
        maxWidth="xl"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">Administrator Updates  -  Select records to be Prev or Kicked.  If nothing is selected the record will default to "Ignore"</DialogTitle>
        <DialogContent className={classes.root}>
          <AdminUpdateSignatures
            xref={xref}
            xrefSequence={xrefSequence}
            processType={"P2"} //Hard coded for now.  Until Enough Data is gathered to determine this, additional DXC services might be needed.
            currentRouting={currentRouting}
            updateRecordToKick={updateRecordToKick}
            updateRecordToPrev={updateRecordToPrev}
            updateIgnoreRecord={updateIgnoreRecord}
          />
          <ReviewAndSubmitPrevsAndKicks
            kickedRecords={kickedRecords}
            prevRecords={prevRecords}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} classes={{ root: classes.buttonColor }}>
            Exit
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AdminUpdateUI;
