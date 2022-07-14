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
  Divider,
  Box,
  TextField,
  DialogContentText 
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

}));


const AttachmentsDisplay = ({ xref, sequence, processType, routingType, userInfo, handleSubmit, attachments, isAuthorizedForAttDelete }) => {

  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [attachmentToDeleteId, setAttachmentToDeleteId] = useState(0);
  const [attachmentToDeleteName, setAttachmentToDeleteName] = useState("");
  const [fieldsMissing, setFieldsMissing] = useState(false);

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

  const handleDownload = (attachmentBlob, fileName) => {

    const binaryString = Array.from(new Uint8Array(attachmentBlob), byte => String.fromCharCode(byte)).join("");

    const formattedFileName = fileName.replace(/ /g, "_"); // replace spaces with underscores for download

    const a = document.createElement("a"); //Create <a>
    a.href = binaryString; //Base64 Goes here
    a.download = formattedFileName; //File name Here
    a.click(); 

  }

 const attachmentsContent = (attachmentTitle, attachmentType, attachmentComment, badge, username, timeCreated, attachmentBlob, attachmentId) => {
    return (
      <Box className={classes.root}>
        {attachmentBlob ? 
        <Tooltip title="Download Attachment" >
        <IconButton onClick={() => handleDownload(attachmentBlob, attachmentTitle)} style={{ marginRight: "10px" }}>
          <GetAppIcon/>
        </IconButton>
        </Tooltip>
        : 
        <IconButton disabled={true} style={{ marginRight: "10px" }}>
          <GetAppIcon/>
        </IconButton>
        }
        {isAuthorizedForAttDelete ?
        <Tooltip title="Delete Attachment">
        <IconButton onClick={() => prepareDelete(attachmentTitle, attachmentId)} style={{ marginRight: "10px" }}>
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
                Sequence: {sequence}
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
          </Grid>

          <Grid item >
            <font className={classes.attachmentComment}>{attachmentComment}</font>
          </Grid>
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
      const attachmentBlob = a && a.attachment
      const fileName = a && a.attachmentFilename
      const fileType = a && a.attachmentType
      const attachmentComment = a && a.attachmentComment
      const attachmentId = a && a.id.attachmentId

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
              
              {attachmentsContent(name, fileType, attachmentComment, userInfo.badge, userInfo.surname, formattedAddedDate, attachmentBlob, attachmentId)}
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
    </>

  );
};

export default AttachmentsDisplay;
