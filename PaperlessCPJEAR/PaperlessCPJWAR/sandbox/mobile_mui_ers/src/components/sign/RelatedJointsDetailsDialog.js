import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import Divider from "@material-ui/core/Divider";
import Box from "@material-ui/core/Box";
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
import PrepAndShowRelatedXREFs from "../customShared/PrepAndShowRelatedXREFs";
import { Container } from "@material-ui/core";

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    overflow: "hidden",
    padding: theme.spacing(0, 3)
  },
  paper: {
    maxWidth: 1000,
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

          joint ? jointRecords.push(<Typography key={index + record.joint} variant="h6" style={{ fontStyle: "bold", color: "black", textAlign: "center" }}>{record.joint}</Typography>)
            : jointRecords.push(<Typography key={index + record.joint} variant="h6" style={{ fontStyle: "bold", color: "black", textAlign: "center" }}> {index}. {record.joint}</Typography>)

          jointRecords.push(<RoutingsOQERow key={index + record.xref} label={"XREF"} labelData={record.xref} />)
          jointRecords.push(<RoutingsOQERow key={index + record.seq} label={"Sequence"} labelData={record.seq} />)
          // jointRecords.push(<RoutingsOQERow label={"Joint"} labelData={record.joint} />)
          jointRecords.push(<RoutingsOQERow key={index + record.secId} label={"Secondary ID"} labelData={record.secId} />)
          jointRecords.push(<RoutingsOQERow key={index + record.secIdExt} label={"Secondary ID Ext."} labelData={record.secIdExt} />)
          jointRecords.push(<RoutingsOQERow key={index + record.level} label={"Level."} labelData={record.level} />)
          jointRecords.push(<RoutingsOQERow key={index + record.status} label={"Status"} labelData={record.status} />)
          // jointRecords.push(<Divider style={{ marginBottom: "1rem" }} />)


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
      {/* <Divider style={{ background: "black", height: 2, marginTop: "2rem", marginBottom: ".5rem"}} /> */}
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

        <Typography variant="h6" style={{ fontStyle: "bold", color: "black", textAlign: "center", padding: "1rem", font: "serif", color: "#5F5F5F" }}>
          {oqeDisplayname}
        </Typography>
        <Grid container wrap="nowrap" spacing={2} direction="row">
          <Typography variant="h6" style={{ fontStyle: "bold", textAlign: "center", paddingLeft: "2rem", font: "serif", color: "#5F5F5F" }}>
            Show All Related
        </Typography>
          <Switch style={{ textAlign: "center" }}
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
          {showAllRelatedXREFS ? <PrepAndShowRelatedXREFs relatedXREFS={relatedXREFS} /> : showAllRelatedJoints(relatedXREFS, joint)}
        </Paper>
      </Dialog>
    </div>
  );
};

export default RelatedJointsDetailsDialog;
