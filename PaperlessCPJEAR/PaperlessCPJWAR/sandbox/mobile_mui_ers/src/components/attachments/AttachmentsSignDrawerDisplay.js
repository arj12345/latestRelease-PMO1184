import ImageList from "@material-ui/core/ImageList";
import ImageListItem from "@material-ui/core/ImageListItem";
import GetAppIcon from '@material-ui/icons/GetApp';
import DeleteIcon from '@material-ui/icons/Delete';
import RemoveIcon from '@material-ui/icons/Remove';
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
  flexEnd: {
    justifyContent: 'flex-end',
  },
  attachmentTitle: {
    fontFamily: "Roboto",
    fontSize: "16px",
    fontWeight: 500,
    color: "#103859"
  }
  , attachmentInfo: {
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


const AttachmentsSignDrawerDisplay = ({ xref, sequence, processType, routingType, userInfo, handleSubmit, attachmentOQEs, setAttachmentOQEs, removeAttachmentReference }) => {

  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [attachmentToDeleteId, setAttachmentToDeleteId] = useState(0);
  const [attachmentToDeleteName, setAttachmentToDeleteName] = useState("");
  const [fieldsMissing, setFieldsMissing] = useState(false);

  const [attachmentsDisplay, setAttachmentsDisplay] = useState(attachmentOQEs);

  const classes = useStyles();

  const prepareDelete = (name, id) => {
    setAttachmentToDeleteName(name)
    setAttachmentToDeleteId(id)
    setOpenConfirmDelete(true)
  }

  // const removeFieldFromArray = (array, value) => {
  //   const index = array.indexOf(value);
  //   if (index > -1) {
  //     array.splice(index, 1);
  //   }
  //   debugger
  //   setAttachmentOQEs(array);
  //   setAttachmentsDisplay(array);
  // }

  // const removeAttachmentReference = (attachmentOQEs, name) => {

  //   for (var i = 0; i < attachmentOQEs.length; i++) {
  //     debugger
  //     if (attachmentOQEs[i].attachmentTitle === name) {
  //       debugger
  //       attachmentOQEs.splice(i, 1);
  //       i--;
  //     }
  //   }
  //   debugger
  //   setAttachmentOQEs(attachmentOQEs);
  //   // setRefresh(attachmentOQEs.length);
  //   setCount(attachmentOQEs.length)
  //   //   for( var i = 0; i < arr.length; i++){ 

  //   //     if ( arr[i] === 5) { 
  //   //         arr.splice(i, 1); 
  //   //         i--; 
  //   //     }
  //   // }


  //   // removeFieldFromArray(attachmentOQEs, name);


  // }

  const handleConfirmDeleteClose = () => {
    setAttachmentToDeleteName("")
    setAttachmentToDeleteId(0)
    setOpenConfirmDelete(false)
    setFieldsMissing(false)
  }

  const handleDelete = () => {
    const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);

    //const attachmentName = event.currentTarget.value;
    let deleteComment = document.getElementById("DELETE_COMMENT").value.toUpperCase()

    if (!deleteComment) {
      setFieldsMissing(true)
    }
    else {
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

    let a = document.createElement("a"); //Create <a>
    a.href = binaryString; //Base64 Goes here
    a.download = fileName; //File name Here
    a.click();

  }

  const attachmentsContent = (attachmentTitle, comment) => {
    return (
      <Box className={classes.root}>

        <Grid container direction="row">
          <Tooltip title="Remove Attachment">
            <IconButton style={{ marginRight: "10px" }}>
              <RemoveIcon onClick={() => removeAttachmentReference(attachmentOQEs, attachmentTitle)} />
            </IconButton>
          </Tooltip>
        </Grid>
        <Grid container direction="column">
          <Grid container direction="row" spacing={2} style={{ marginBottom: "1px" }}>
            <Grid item>
              <font className={classes.attachmentTitle}>
                <b>{attachmentTitle}</b>
              </font>
            </Grid>

            <Grid item >
              <font className={classes.attachmentComment}>{comment}</font>
            </Grid>

          </Grid>
        </Grid>
      </Box>
    );
  }

  // const attachmentsContent = (attachmentTitle, attachmentFileName, attachmentComment, badge, username, timeCreated, attachmentBlob, attachmentId) =>{
  //   return(
  //    <Box className={classes.root}>

  //      <Grid container direction="row">
  //       <Tooltip title="Download Attachment" >
  //         {/* <GetAppIcon style={{ marginRight: "10px" }} /> */}
  //         <IconButton style={{ marginRight: "10px" }}>
  //           <GetAppIcon onClick={() => handleDownload(attachmentBlob, attachmentFileName)}/>
  //         </IconButton>
  //       </Tooltip>
  //       <Tooltip title="Delete Attachment">
  //         <IconButton style={{ marginRight: "10px" }}>
  //           <DeleteIcon onClick={() => prepareDelete(attachmentTitle, attachmentId)}/>
  //         </IconButton>
  //       </Tooltip>
  //      </Grid>
  //      <Grid container direction="column">
  //     <Grid container direction="row" spacing={2} style={{ marginBottom: "1px" }}>
  //       <Grid item>
  //         <font className={classes.attachmentTitle}>
  //           <b>{attachmentTitle}</b>
  //         </font>
  //       </Grid>

  //       <Grid item>
  //         <font className={classes.attachmentInfo}>
  //           Sequence: {sequence}
  //         </font>
  //       </Grid>
  //       <Grid item>
  //         <font className={classes.attachmentInfo}>
  //           Badge: {badge}
  //         </font>
  //       </Grid>
  //       <Grid item>
  //         <font className={classes.attachmentInfo}>
  //           Filename: {attachmentFileName}
  //         </font>
  //       </Grid>
  //       <Grid item>
  //         <font className={classes.attachmentInfo}>
  //           Time Added: {timeCreated}
  //         </font>
  //       </Grid>
  //     </Grid>

  //       <Grid item >
  //         <font className={classes.attachmentComment}>{attachmentComment}</font>
  //       </Grid>

  //      </Grid>
  //      </Box>
  //   );
  // }

  const show = () => {

    const attachmentsList = []

    attachmentOQEs && attachmentOQEs.map((a, index) => {


      console.table(a)

      const name = a && a.attachmentTitle;
      const comment = a && a.attachmentComment;

      attachmentsList.push(
        <Grid item key={index}>
          <Grid container direction="row">
            {attachmentsContent(name, comment)}
          </Grid>
        </Grid>
      )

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
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: 255 }}
            />
            <Toolbar classes={{ root: classes.flexEnd }}>
              <Button onClick={() => handleConfirmDeleteClose()} classes={{ root: classes.buttonColor }}>
                Cancel
            </Button>
              <CustomButton text="Submit" onClick={() => handleDelete()} />
            </Toolbar>
          </DialogContent>

        </Dialog>
      ) : null}
    </>

  );
};

export default AttachmentsSignDrawerDisplay;
