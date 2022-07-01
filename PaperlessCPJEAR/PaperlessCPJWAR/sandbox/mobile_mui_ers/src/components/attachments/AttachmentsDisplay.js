import ImageList from "@material-ui/core/ImageList";
import ImageListItem from "@material-ui/core/ImageListItem";
import GetAppIcon from '@material-ui/icons/GetApp';
import DeleteIcon from '@material-ui/icons/Delete';
import InfoIcon from '@material-ui/icons/Info';
import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import AttachmentServices from "../attachments/AttachmentServices";
import AddAttachment from "../attachments/AddAttachment";
import ListItemAvatar from '@material-ui/core/ListItemAvatar';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import ListItem from '@material-ui/core/ListItem';
import Avatar from '@material-ui/core/Avatar';
import CustomButton from "../customShared/CustomButton";
import { convertUTCDateToLocalDate } from "../helpers/cpjUtils";
import {
  Toolbar,
  Grid,
  Typography,
  Tooltip,
  List,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Button,
  Divider
} from "@material-ui/core/";


const useStyles = makeStyles(theme => ({
  root: {
    display: "flex",
    "& > *": {
      margin: theme.spacing(1)
    }
  },
  imageList: {
    width: "100%",
    // height: 750,
  },
  buttonColor: {
    color: "#3498db !important"
  },
  flexEnd:{
    justifyContent: 'flex-end',
  },
  nameSG: {
    fontFamily: "Roboto",
    fontSize: "16px",
    fontWeight: 500,
    color: "#103859"
  }
  ,badgeSG: {
    fontFamily: "Roboto",
    fontSize: "14px",
    fontWeight: 400,
    color: "rgb(111, 115, 117)"
  },
  dateSG: {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: 400,
    color: "rgb(111, 115, 117)",
    marginTop: "12px"
  },
  commentSG: {
    fontFamily: "Roboto",
    fontSize: "14px",
    fontWeight: 300,
    color: "#103859",
    marginTop: "20px",
    lineHeight: "20p"
  }

}));


const AttachmentsDisplay = ({ xref, sequence, processType, routingType, userInfo, handleSubmit, attachments }) => {

  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [attachmentToDelete, setAttachmentToDelete] = useState("");

  const classes = useStyles();

  const prepareDelete = (name) =>{
    setAttachmentToDelete(name)
    setOpenConfirmDelete(true)
  }

  const handleConfirmDeleteClose = () =>{
    setAttachmentToDelete("")
    setOpenConfirmDelete(false)
  }

  const handleDelete = () => {
    const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);

    //const attachmentName = event.currentTarget.value;

    attachmentsServices.deleteAttachment(attachmentToDelete).then((response) => {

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

  const attachmentsContent = (attachmentTitle, attachmentFileName, attachmentComment, badge, username, timeCreated, attachmentBlob) =>{
    return(
      <Grid container className={classes.root} alignItems="flex-start" style={{ marginBottom: "1.5rem" }}>
          <Grid item>
            <Grid
              container
              alignItems="flex-start"
              spacing={2}
              direction="column"
            >
              <Grid container direction="row" spacing={2}>
              {/* style={{ marginTop: "5px" }} */}
              <Tooltip title="Download Attachment" >
                {/* <GetAppIcon style={{ marginRight: "10px" }} /> */}
                <IconButton style={{ marginRight: "10px" }}>
                  <GetAppIcon onClick={() => handleDownload(attachmentBlob, attachmentFileName)}/>
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete Attachment">
                <IconButton style={{ marginRight: "10px" }}>
                  <DeleteIcon onClick={() => prepareDelete(attachmentTitle)}/>
                </IconButton>
              </Tooltip>

              <Grid item direction="column" spacing={2}> 
              {/* may need to change to container */}
                <Grid item>
                  <font className={classes.nameSG}>
                    <b>{attachmentTitle}</b>
                  </font>
                </Grid>
                <Grid item >
                <font className={classes.commentSG}>{attachmentComment}</font>
                </Grid>
              </Grid>
                <Grid item>
                  <font className={classes.badgeSG}>
                    Sequence: {sequence}  &nbsp;&nbsp;&nbsp;  Badge: {badge}
                  </font>
                </Grid>
                <Grid item>
                  <font className={classes.badgeSG}>
                  Filename: {attachmentFileName}  &nbsp;&nbsp;&nbsp;  Time Added: {timeCreated}
                  </font>
                </Grid>
                {/* <Grid item>
                  <font className={classes.badgeSG}>
                    {deficiencyCodeLabel}  &nbsp;&nbsp;&nbsp;  {deficiencyDescriptionLabel}
                  </font>
                </Grid> */}
              </Grid>
              {/* <font className={classes.dateSG}>{timeCreated}</font> */}
              
              {/* <Divider  /> */}
            </Grid>
          </Grid>
        </Grid>
    );
  }

  const show = () => {

    const attachmentsList = []

    attachments && attachments.map((a, index) => {



      console.log("TEST!!")
      console.log(a)

      const name = a && a.id.attachmentTitle;
      const type = a && a.attachmentType
      const addedDate = a && a.createdTime
      const attachmentBlob = a && a.attachment
      const fileName = a && a.attachmentFilename
      const attachmentComment = a && a.attachmentComment

      const formattedAddedDate = convertUTCDateToLocalDate(
        new Date(addedDate)
      );

      const fileToolTip = `Type:  ${type}  Added: ${addedDate}`

      // const headerTitle = `${viewName}  ${disclosure}/${disclosreRev}`
      // const headerTitle = `${count}. ${name}`

      attachmentsList.push(
        <Grid item key={index}>
          <Grid container direction="row">
            {/* <Typography variant="h6" style={{ fontStyle: "bold", font: "serif", color: "#5F5F5F" }}> */}
              {/* <Tooltip title={fileToolTip} >
              <IconButton style={{ marginRight: "10px" }} disableFocusRipple={true} disableRipple={true}>
                <InfoIcon/>
              </IconButton>
              </Tooltip> */}
              
              {attachmentsContent(name, fileName, attachmentComment, userInfo.badge, userInfo.surname, formattedAddedDate, attachmentBlob)}
            {/* </Typography> */}
          </Grid>
        </Grid>
      )

      // attachmentsList.push(
      //   <ListItem
      //     secondaryAction={
      //       <IconButton edge="end" aria-label="delete">
      //         <DeleteIcon onClick={() => handleDelete(name)}/>
      //       </IconButton>
      //     }
      //     >
      //     <ListItemAvatar>
      //       <Avatar>
      //         <GetAppIcon />
      //         {/* <Tooltip title={fileToolTip} >
      //         <InfoIcon style={{ marginRight: "10px" }} />
      //         </Tooltip> */}
      //       </Avatar>
      //     </ListItemAvatar>
      //     <ListItemText
      //       primary="Single-line item"
      //       //secondary={secondary ? 'Secondary text' : null}
      //     />
      //   </ListItem>
      // )

    })
    return attachmentsList;
  }


  return (
    <>
    <List dense={true}>
      {show()}
    </List>
    {openConfirmDelete === true ? (
        <Dialog
          open={openConfirmDelete}
          disableBackdropClick={true}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            Are you sure you want to delete this attachment?
            </DialogTitle>
          <DialogContent>
          <Typography>{attachmentToDelete}</Typography>
          <Toolbar classes={{root: classes.flexEnd}}>
            <Button onClick={() => handleConfirmDeleteClose()}  classes={{ root: classes.buttonColor }}>
              Cancel
            </Button>
            <CustomButton text="Submit" onClick={() => handleDelete()}/>
            </Toolbar>
          </DialogContent>

        </Dialog>
      ) : null}
    </>

  );
};

export default AttachmentsDisplay;
