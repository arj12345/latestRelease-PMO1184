import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import Divider from "@material-ui/core/Divider";
import Grid from "@material-ui/core/Grid";
import IconButton from "@material-ui/core/IconButton";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import Switch from "@material-ui/core/Switch";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import Close from "@material-ui/icons/Close";
import React, { useState } from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";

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

const RelatedJointsDetailsDialog = ({
  joint,
  jointIndex,
  oqeDisplayname,
  relatedXREFS
}) => {

  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const handleClickOpen = () => { setOpen(true); };
  const handleClose = () => { setOpen(false); };

  const handleSwitchShowAll = event => {
    setShowAllRelatedXREFS(event.target.checked);
  }

  const [showAllRelatedXREFS, setShowAllRelatedXREFS] = React.useState(false);

  const showAllRelatedJoints = (relatedXREFS, joint) => {

    const jointRecords = []

    if (relatedXREFS) {
      relatedXREFS.map((record, index) => {
        index++

        if (!joint || (joint && record.joint === joint)) { //If no joint number passed in then show all records, else filter

          joint ? jointRecords.push(<Typography variant="h6" style={{ fontStyle: "bold", color: "black", textAlign: "center" }}>{record.joint}</Typography>)
            : jointRecords.push(<Typography variant="h6" style={{ fontStyle: "bold", color: "black", textAlign: "center" }}> {index}. {record.joint}</Typography>)

          jointRecords.push(<RoutingsOQERow label={"XREF"} labelData={record.xref} />)
          jointRecords.push(<RoutingsOQERow label={"Sequence"} labelData={record.seq} />)
          // jointRecords.push(<RoutingsOQERow label={"Joint"} labelData={record.joint} />)
          jointRecords.push(<RoutingsOQERow label={"Secondary ID"} labelData={record.secId} />)
          jointRecords.push(<RoutingsOQERow label={"Secondary ID Ext."} labelData={record.secIdExt} />)
          jointRecords.push(<RoutingsOQERow label={"Level."} labelData={record.level} />)
          jointRecords.push(<RoutingsOQERow label={"Status"} labelData={record.status} />)
          jointRecords.push(<Divider style={{ marginBottom: "1rem" }} />)


        }
      })

    }


    return <>
      <Grid container wrap="nowrap" spacing={2} direction="column">
        {jointRecords}
      </Grid>
    </>
  }


  return (
    <div className={classes.root}>

      <Tooltip title="Show Joint Details" placement="left-start">
        <IconButton component="span" onClick={handleClickOpen}>
          <Typography variant="h6" style={{ fontStyle: "bold", color: "darkBlue", textDecoration: "underline" }}>
            {jointIndex + ".  " + joint}
          </Typography>
        </IconButton>
      </Tooltip>


      <Dialog
        fullWidth
        maxWidth="lg"
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
        // style={{width: "777px"}}
      >

        <Typography variant="h6" style={{ fontStyle: "bold", color: "black", textAlign: "center", padding: "1rem" }}>
          {oqeDisplayname}
        </Typography>

        <Grid container wrap="nowrap" spacing={2} direction="row">
          <Typography variant="h6" style={{ fontStyle: "bold", paddingLeft: "2rem" }}>
            Show All Related
        </Typography>
          <Switch
            checked={showAllRelatedXREFS}
            onChange={handleSwitchShowAll}
            color="primary"
          />
        </Grid>



        <DialogActions>
          <IconButton component="span" onClick={handleClose}>
            <Close />
          </IconButton>{" "}
        </DialogActions>
        <Paper className={classes.paper}>
          {showAllRelatedXREFS ? showAllRelatedJoints(relatedXREFS, null) : showAllRelatedJoints(relatedXREFS, joint)}
        </Paper>
      </Dialog>
    </div>
  );
};

export default RelatedJointsDetailsDialog;
