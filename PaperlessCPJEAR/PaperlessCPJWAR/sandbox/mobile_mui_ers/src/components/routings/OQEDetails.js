import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import React, { useState } from "react";
import CustomLabelDataRow from "../customShared/CustomLabelDataRow";
import { Grid } from "@material-ui/core/";


const OQEDetails = ({ buttonName, dialogTitle, details }) => {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button
        variant="contained"
        size="small"
        color="primary"
        style={{ marginTop: "10px", marginBottom: "10px" }}
        onClick={handleClickOpen}
      >
        {buttonName}
      </Button>

      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">{dialogTitle}</DialogTitle>
        {/* <DialogContentText>* Indicates required field.</DialogContentText> */}

        {/* {oqeDetails} */}

        <DialogContent>
          {details
            ? 
            <Grid item xs={12}>
            <Grid container item xs={12} spacing={2}>
              {details.map((oqe, index) => (
                <Grid key={index} item xs={3}>
                  <CustomLabelDataRow
                    key={index}
                    label={oqe.labelName}
                    labelData={oqe.value}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
            : null}
        </DialogContent>


        {/* <Grid item xs={12}>
          <Grid container item xs={12} spacing={1}>
            {oqes.map((oqe, index) => (
              <Grid key={index} item xs={3}>
                <CustomLabelDataRow
                  key={index}
                  label={oqe.labelName}
                  labelData={oqe.value}
                />
              </Grid>
            ))}
          </Grid>
        </Grid> */}

        {/* <List>
          {details.map((oqe, index) => (
            <ListItem>
              {oqe.labelName}
              {oqe.value}
            </ListItem>
          ))}
        </List> */}

        <DialogActions>
          <Button onClick={handleClose} color="primary">
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default OQEDetails;
