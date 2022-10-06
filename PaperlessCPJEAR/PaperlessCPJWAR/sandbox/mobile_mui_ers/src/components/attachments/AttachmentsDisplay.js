import ImageList from "@material-ui/core/ImageList";
import ImageListItem from "@material-ui/core/ImageListItem";
import GetAppIcon from '@material-ui/icons/GetApp';
import DeleteIcon from '@material-ui/icons/Delete';
import DoNotDisturbIcon from '@material-ui/icons/NotInterested';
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
  Divider,
  Box,
  TextField,
  DialogContentText,
  CircularProgress,
  Container
} from "@material-ui/core/";


const useStyles = makeStyles(theme => ({
  root: {
    display: "flex",
    marginBottom: "2rem",
    flexDirection: 'row'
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
  attachmentTitle: {
    fontFamily: "Roboto",
    fontSize: "16px",
    fontWeight: 500,
    color: "#103859"
  }
  ,attachmentInfo: {
    fontFamily: "Roboto",
    fontSize: "14px",
    fontWeight: 400,
    color: "rgb(111, 115, 117)"
  },
  attachmentDate: {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: 400,
    color: "rgb(111, 115, 117)",
    marginTop: "12px"
  },
  attachmentComment: {
    fontFamily: "Roboto",
    fontSize: "14px",
    fontWeight: 300,
    color: "#103859",
    marginTop: "20px",
    lineHeight: "20p"
  },
  errorText: {
    color: "red"
  },
  cssOutlinedInput: {
    '&$cssFocused $notchedOutline': {
      borderColor: '#3498db !important',
    }

  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: '1px',
  },
  cssLabel: {
    '&$cssFocused': { color: '#3498db !important' }
  },

}));


const AttachmentsDisplay = ({ xref, sequence, processType, routingType, userInfo, handleSubmit, attachments, isAuthorizedForAttDelete, isAuthorizedForAttAdd }) => {

  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [attachmentToDeleteId, setAttachmentToDeleteId] = useState(0);
  const [attachmentToDeleteName, setAttachmentToDeleteName] = useState("");
  const [openConfirmDeactivate, setOpenConfirmDeactivate] = useState(false);
  const [attachmentToDeactivateId, setAttachmentToDeactivateId] = useState(0);
  const [attachmentToDeactivateName, setAttachmentToDeactivateName] = useState("");
  const [fieldsMissing, setFieldsMissing] = useState(false);
  const [loadingAttachment, setLoadingAttachment] = useState(false)

  const classes = useStyles();

  const prepareDelete = (name, id) =>{
    setAttachmentToDeleteName(name)
    setAttachmentToDeleteId(id)
    setOpenConfirmDelete(true)
  }

  const handleConfirmDeleteClose = () =>{
    setAttachmentToDeleteName("")
    setAttachmentToDeleteId(0)
    setOpenConfirmDelete(false)
    setFieldsMissing(false)
  }

  const handleDelete = () => {
    const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);

    //const attachmentName = event.currentTarget.value;
    let deleteComment = document.getElementById("DELETE_COMMENT").value.toUpperCase()

    if(!deleteComment){
      setFieldsMissing(true)
    }
    else{
      attachmentsServices.deleteAttachment(attachmentToDeleteId, deleteComment).then((response) => {

        notify(response.data.message, SUCCESS);
        handleSubmit(xref)

      }).catch(error => {
        notify("Failed attempting to delete an attachment" + error.toString(), ERROR);
      })
    }
  }

  const prepareDeactivate = (name, id) =>{
    setAttachmentToDeactivateName(name)
    setAttachmentToDeactivateId(id)
    setOpenConfirmDeactivate(true)
  }

  const handleConfirmDeactivateClose = () =>{
    setAttachmentToDeactivateName("")
    setAttachmentToDeactivateId(0)
    setOpenConfirmDeactivate(false)
    setFieldsMissing(false)
  }

  const handleDeactivate = () => {
    const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);

    //const attachmentName = event.currentTarget.value;
    let deactivateComment = document.getElementById("DEACTIVATE_COMMENT").value.toUpperCase()

    if(!deactivateComment){
      setFieldsMissing(true)
    }
    else{
      attachmentsServices.deactivateAttachment(attachmentToDeactivateId, deactivateComment).then((response) => {

        notify(response.data.message, SUCCESS);
        handleSubmit(xref)

      }).catch(error => {
        notify("Failed attempting to deactivate an attachment" + error.toString(), ERROR);
      })
    }
  }

  const getAttachmentBlobAndDownload = (fileName, attachmentId) =>{
    const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);
    
    const attachmentIdList = [attachmentId]

    setLoadingAttachment(true)
    attachmentsServices.getAttachmentBlob(attachmentIdList).then((response) => {
      setLoadingAttachment(false)

      //get blob
      console.log(response.data);
      console.log(response.data.data);
      console.log(response.data.data.blobAndInfoList[0].attachment)
      
      if(response.data.data.blobAndInfoList[0]){
        handleDownload(response.data.data.blobAndInfoList[0].attachment, fileName)
      }
      else{
        notify("Unable to retrieve the selected attachment from the server", ERROR);
      }

    }).catch(error => {
      setLoadingAttachment(false)
      notify("Failed attempting to fetch an attachment from the server" + error.toString(), ERROR);
    })
  }

  const handleDownload = (attachmentBlob, fileName) => {

    const binaryString = Array.from(new Uint8Array(attachmentBlob), byte => String.fromCharCode(byte)).join("");

    const formattedFileName = fileName.replace(/ /g, "_"); // replace spaces with underscores for download

    const a = document.createElement("a"); //Create <a>
    a.href = binaryString; //Base64 Goes here
    a.download = formattedFileName; //File name Here
    a.click(); 

  }

 const attachmentsContent = (attachmentTitle, attachmentType, attachmentComment, badge, username, timeCreated, attachmentId, status, modifiedBadge, modifiedComment, formattedModifiedTime, attachmentSequence, attachmentRoutingType) => {
    return (
      <Box className={classes.root}>
        <Tooltip title="Download Attachment" >
        <IconButton disabled={status === "DELETED" ? true : false} onClick={() => getAttachmentBlobAndDownload(attachmentTitle, attachmentId)} style={{ width:"48px", height:"49px", marginRight: "10px" }}>
          <GetAppIcon/>
        </IconButton>
        </Tooltip>
        {isAuthorizedForAttAdd ?
        <Tooltip title="Deactivate Attachment">
        <IconButton disabled={(status === "DEACTIVATED" || status === "DELETED" || status === "KICKED" || attachmentRoutingType) ? true : false} onClick={() => prepareDeactivate(attachmentTitle, attachmentId)} style={{ width:"48px", height:"49px", marginRight: "10px" }}>
          <DoNotDisturbIcon/>
        </IconButton>
        </Tooltip>
         : 
         null
         } 
        {isAuthorizedForAttDelete ?
        <Tooltip title="Delete Attachment">
        <IconButton disabled={status === "DELETED" ? true : false} onClick={() => prepareDelete(attachmentTitle, attachmentId)} style={{ width:"48px", height:"49px", marginRight: "10px" }}>
          <DeleteIcon/>
        </IconButton>
        </Tooltip>
        : null}
        

        <Grid container direction="column" >
          <Grid container direction="row" spacing={2} style={{ marginBottom: "1px" }}>
            <Grid item>
              <font className={classes.attachmentTitle}>
                <b>{attachmentTitle}</b>
              </font>
            </Grid>

            <Grid item>
              <font className={classes.attachmentInfo}>
                Sequence: {attachmentSequence}
              </font>
            </Grid>
            <Grid item>
              <font className={classes.attachmentInfo}>
                Badge: {badge}
              </font>
            </Grid>
            <Grid item>
              <font className={classes.attachmentInfo}>
                File Type: {attachmentType}
              </font>
            </Grid>
            <Grid item>
              <font className={classes.attachmentInfo}>
                Time Added: {timeCreated}
              </font>
            </Grid>
            <Grid item>
              <font className={classes.attachmentInfo}>
                Status: {status}
              </font>
            </Grid>
          </Grid>

          {status === "DEACTIVATED" || status === "KICKED" ? 
          <div>
          <Grid container direction="row" spacing={2} style={{ marginBottom: "1px" }}>
            <Grid item>
              <font className={classes.attachmentInfo}>
                Deactivated Badge: {modifiedBadge}
              </font>
            </Grid>
            <Grid item>
              <font className={classes.attachmentInfo}>
                Deactivated Time: {formattedModifiedTime}
              </font>
            </Grid>
            </Grid>

          <Grid item >
          <font className={classes.attachmentComment}>Deactivated Comment: {modifiedComment}</font>
          </Grid>

          <Grid item >
            <font className={classes.attachmentComment}>Original Comment: {attachmentComment}</font>
          </Grid>
          </div>
          : 
          null}

        {status === "DELETED" ? 
          <div>
          <Grid container direction="row" spacing={2} style={{ marginBottom: "1px" }}>
            <Grid item>
              <font className={classes.attachmentInfo}>
                Deleted Badge: {modifiedBadge}
              </font>
            </Grid>
            <Grid item>
              <font className={classes.attachmentInfo}>
                Deleted Time: {formattedModifiedTime}
              </font>
            </Grid>
            </Grid>

          <Grid item >
          <font className={classes.attachmentComment}>Deleted Comment: {modifiedComment}</font>
          </Grid>

          <Grid item >
            <font className={classes.attachmentComment}>Original Comment: {attachmentComment}</font>
          </Grid>
          </div>
          : 
          null}

        {status !== "DEACTIVATED" && status !== "DELETED"  && status !== "KICKED" ? 
          <Grid item >
            <font className={classes.attachmentComment}>{attachmentComment}</font>
          </Grid>
        :
        null}
        </Grid>

      </Box>
    );
  }

  const show = () => {

    const attachmentsList = []

    attachments && attachments.map((a, index) => {



      console.log("TEST!!")
      console.log(a)

      const name = a && a.attachmentTitle;
      const type = a && a.attachmentType
      const addedDate = a && a.createdTime
      //const attachmentBlob = a && a.attachment Blob is no longer passed in here, blob will be retrieved from server when user downloads attachment
      const fileType = a && a.attachmentType
      const attachmentComment = a && a.attachmentComment
      const attachmentId = a && a.id.attachmentId
      const status = a && a.status
      const modifiedBadge = a && a.modifiedBadge;
      const modifiedComment = a && a.modifiedComment;
      const modifiedTime = a && a.modifiedTime;
      const attachmentSequence = a && a.xrefSeq
      const attachmentRoutingType = a && a.routingType

      const formattedAddedDate = convertUTCDateToLocalDate(
        new Date(addedDate)
      );

      const formattedModifiedTime = convertUTCDateToLocalDate(
        new Date(modifiedTime)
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
              
              {attachmentsContent(name, fileType, attachmentComment, userInfo.badge, userInfo.surname, formattedAddedDate, attachmentId, status, modifiedBadge, modifiedComment, formattedModifiedTime, attachmentSequence, attachmentRoutingType)}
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
            Are you sure you want to delete this attachment? This action cannot be undone.
            </DialogTitle>
          <DialogContent>
          {fieldsMissing ? (
            <DialogContentText className={classes.errorText}>A comment is required to delete an attachment.</DialogContentText>

        )
        :
            null
        }
          <Typography>{attachmentToDeleteName}</Typography>
          <TextField
            InputLabelProps={{
                classes: {
                root: classes.cssLabel,
                focused: classes.cssFocused,
                },
            }}
            InputProps={{
                classes: {
                root: classes.cssOutlinedInput,
                focused: classes.cssFocused,
                notchedOutline: classes.notchedOutline,
                }
            }}
            variant="outlined"
            margin="dense"
            id="DELETE_COMMENT"
            label="Comment"
            fullWidth
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 255 }}
            />
          <Toolbar classes={{root: classes.flexEnd}}>
            <Button onClick={() => handleConfirmDeleteClose()}  classes={{ root: classes.buttonColor }}>
              Cancel
            </Button>
            <CustomButton text="Submit" onClick={() => handleDelete()}/>
            </Toolbar>
          </DialogContent>

        </Dialog>
      ) : null}

      {openConfirmDeactivate === true ? (
        <Dialog
          open={openConfirmDeactivate}
          disableBackdropClick={true}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            Are you sure you want to deactivate this attachment? This action cannot be undone.
            </DialogTitle>
          <DialogContent>
          {fieldsMissing ? (
            <DialogContentText className={classes.errorText}>A comment is required to deactivate an attachment.</DialogContentText>

        )
        :
            null
        }
          <Typography>{attachmentToDeactivateName}</Typography>
          <TextField
            InputLabelProps={{
                classes: {
                root: classes.cssLabel,
                focused: classes.cssFocused,
                },
            }}
            InputProps={{
                classes: {
                root: classes.cssOutlinedInput,
                focused: classes.cssFocused,
                notchedOutline: classes.notchedOutline,
                }
            }}
            variant="outlined"
            margin="dense"
            id="DEACTIVATE_COMMENT"
            label="Comment"
            fullWidth
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 255 }}
            />
          <Toolbar classes={{root: classes.flexEnd}}>
            <Button onClick={() => handleConfirmDeactivateClose()}  classes={{ root: classes.buttonColor }}>
              Cancel
            </Button>
            <CustomButton text="Submit" onClick={() => handleDeactivate()}/>
            </Toolbar>
          </DialogContent>

        </Dialog>
      ) : null}

      {loadingAttachment === true ? (
        <Dialog
          open={loadingAttachment}
          disableBackdropClick={true}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">
            Downloading attachment...
            </DialogTitle>
          <DialogContent>
              <Box display="flex" justifyContent="center" style={{ marginBottom: 10 }}>
                <CircularProgress style={{ color: "#3498db" }} />
              </Box>
          </DialogContent>

        </Dialog>
      ) : null}
    </>

  );
};

export default AttachmentsDisplay;
