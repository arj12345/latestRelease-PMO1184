import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import { makeStyles } from '@material-ui/core/styles';
import Typography from "@material-ui/core/Typography";
import React from "react";
import HTMLToolTip from "../customShared/HTMLToolTip";

const useStyles = makeStyles(theme => ({
  imageSizing: {
    // flex: 1,
    // height: "100%",
    width: "100%",
    resizeMode: "contain"
  },

}));

export default function PMILargerView({ url, viewName, disclosure, disclosureRev, openPMILargeView, handleImageClick }) {

  const classes = useStyles();

  return (
    <>
      <Dialog
        fullScreen
        open={openPMILargeView}
        // onClose={handleNo}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogContent>
          <HTMLToolTip
            title={
              <React.Fragment>
                <Typography color="inherit">{viewName}</Typography>
                <Typography color="inherit">{disclosure}/{disclosureRev}</Typography>
                <b><em>{"Click to exit fullscreen view"}</em></b>
              </React.Fragment>
            }>
            <img src={url} onClick={handleImageClick} className={classes.imageSizing} />
          </HTMLToolTip>
        </DialogContent>

      </Dialog>
    </>
  );
}
