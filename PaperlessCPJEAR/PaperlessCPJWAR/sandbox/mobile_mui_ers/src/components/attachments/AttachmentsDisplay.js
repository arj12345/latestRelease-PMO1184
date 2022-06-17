import Grid from "@material-ui/core/Grid";
import ImageList from "@material-ui/core/ImageList";
import ImageListItem from "@material-ui/core/ImageListItem";
import GetAppIcon from '@material-ui/icons/GetApp';
import DeleteIcon from '@material-ui/icons/Delete';
import InfoIcon from '@material-ui/icons/Info';
import React from "react";
import { Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import notify from "../alerts/notifier";


const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    overflow: 'hidden',
    backgroundColor: theme.palette.background.paper,
  },
  imageList: {
    width: "100%",
    // height: 750,
  },

}));


const AttachmentsDisplay = ({ attachments }) => {


  const classes = useStyles();

  const handleDelete = () => {
    notify("Attachment has been deleted (Run Service Here)")
  }

  const handleDownload = () => {
    notify("Attachment has been downloaded (Run Service Here)")
  }


  const show = () => {

    const images = []

    attachments && attachments.map((a, index) => {

      const count = index + 1;

      //       acronym: "AWPSS"
      // additionalInformation: null
      // deactivated: null
      // details: null
      // name: "Automated Weld Process Selection System"
      // timestamp: "2020-04-29T00:00:00Z"
      // url: null

      const name = a && a.name;
      const type = a && a.acronym
      const addedDate = a && a.timestamp

      const fileToolTip = `Type:  ${type}  Added: ${addedDate}`

      // const headerTitle = `${viewName}  ${disclosure}/${disclosreRev}`
      // const headerTitle = `${count}. ${name}`

      images.push(
        <Grid item key={index}>
          <Grid container direction="row">
            <Typography variant="h6" style={{ fontStyle: "bold", font: "serif", color: "#5F5F5F" }}>
              <Tooltip title={fileToolTip} >
                <InfoIcon style={{ marginRight: "10px" }} />
              </Tooltip>
              <Tooltip title="Download Attachment" onClick={handleDownload}>
                <GetAppIcon style={{ marginRight: "10px" }} />
              </Tooltip>
              <Tooltip title="Delete Attachment" onClick={handleDelete} >
                <DeleteIcon style={{ marginRight: "10px" }} />
              </Tooltip>
              {name}
            </Typography>
          </Grid>
        </Grid>


      )

    })
    return images;
  }


  return (
    <>
      {show()}
    </>

  );
};

export default AttachmentsDisplay;
