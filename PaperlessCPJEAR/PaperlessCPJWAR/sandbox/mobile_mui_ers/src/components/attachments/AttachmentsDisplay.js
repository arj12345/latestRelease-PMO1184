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
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import AttachmentServices from "../attachments/AttachmentServices";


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


const AttachmentsDisplay = ({ xref, sequence, processType, routingType, userInfo, handleSubmit, attachments }) => {


  const classes = useStyles();

  const handleDelete = (name) => {
    const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);

    //const attachmentName = event.currentTarget.value;

    attachmentsServices.deleteAttachment(name).then((response) => {

      notify(response.data.message, SUCCESS);
      handleSubmit(xref)

    }).catch(error => {
      notify("Failed attempting to delete an attachment" + error.toString(), ERROR);
    })
  }

  const handleDownload = (attachmentBlob, fileName) => {

    const binaryString = Array.from(new Uint8Array(attachmentBlob), byte => String.fromCharCode(byte)).join("");

    let a = document.createElement("a"); //Create <a>
    a.href = binaryString; //Base64 Goes here
    a.download = fileName; //File name Here
    a.click(); 

    notify("Attachment has been downloaded (Run Service Here)")
  }


  const show = () => {

    const images = []

    attachments && attachments.map((a, index) => {

      const count = index + 1;


      console.log("TEST!!")
      console.log(a)

      const name = a && a.id.attachmentName;
      const type = a && a.attachmentType
      const addedDate = a && a.createdTime
      const attachmentBlob = a && a.attachment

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
              <Tooltip title="Download Attachment" onClick={() => handleDownload(attachmentBlob, name)}>
                <GetAppIcon style={{ marginRight: "10px" }} />
              </Tooltip>
              <Tooltip title="Delete Attachment" onClick={() => handleDelete(name)} >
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
