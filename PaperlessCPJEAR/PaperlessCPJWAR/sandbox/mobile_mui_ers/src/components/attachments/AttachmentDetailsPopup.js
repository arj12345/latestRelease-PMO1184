import { CircularProgress, Tooltip } from "@material-ui/core/";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import Close from "@material-ui/icons/Close";
import InfoIcon from "@material-ui/icons/Info";
import React, { useState } from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import IconButton from "@material-ui/core/IconButton";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    overflow: "hidden",
    padding: theme.spacing(0, 3)
  },
  paper: {
    maxWidth: 800,
    margin: `${theme.spacing(1)}px auto`,
    padding: theme.spacing(2)
  }
}));

const AttachmentDetailsPopup = ({
  attachment
}) => {
  const classes = useStyles();

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className={classes.root}>
      <IconButton component="span" onClick={handleClickOpen}>
        <Tooltip title="Show Attachment Details">
          <InfoIcon style={{ color: "#2d3436" /*City Lights*/ }} />
        </Tooltip>
      </IconButton>

      <Dialog
        // fullScreen
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <DialogActions>
          <IconButton component="span" onClick={handleClose}>
            <Close />
          </IconButton>{" "}
        </DialogActions>
        <Paper className={classes.paper}>
          <Grid container wrap="nowrap" spacing={2} direction="column">
            <RoutingsOQERow label={"Title"} labelData={attachment.attachmentTitle} />
            <RoutingsOQERow label={"Comment"} labelData={attachment.attachmentComment} />
            <RoutingsOQERow label={"File Name"} labelData={attachment.attachmentFilename} />
            <RoutingsOQERow label={"File Type"} labelData={attachment.attachmentType} />
            <RoutingsOQERow label={"Created Time"} labelData={attachment.createdTime} />
            <RoutingsOQERow label={"Added by"} labelData={attachment.username} />
            <RoutingsOQERow label={"Badge"} labelData={attachment.badge} />
            <RoutingsOQERow label={"Status"} labelData={attachment.status} />
            <RoutingsOQERow label={"Security Level"} labelData={attachment.securityType} />


            {/* attachment: null
attachmentBlob: "ZGF0YTppbWFnZS9qcGVnO2Jhc2U2NCwvOWovNEFBUVNrWkpSZ
attachmentComment: "TEST LONG COMMENT JPEG"
attachmentFilename: "EBparkignSpot.jpg"
attachmentTitle: "EBPARKIGNSPOT"
attachmentType: undefined
badge: "908044"
createdTime: null
id: {xrefId: '9ZU4G', attachmentId: 0}
modifiedBadge: null
modifiedComment: null
modifiedTime: null
processType: "P1"
routingType: "FIT"
securityType: null
status: "-RWXSign"
username: "eqacpjsign"
xrefSeq: "01"
[[Prototype]]: Object */} 
            
          </Grid>
        </Paper>
      </Dialog>
    </div>
  );
};

export default AttachmentDetailsPopup;
