import React, { useState } from "react";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import Fab from "@material-ui/core/Fab";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import { EBDT_BASE, MOBILE_ERS_BASE, CREDS_LOCAL } from "../../Constants";
import { CircularProgress } from "@material-ui/core/";
import axios from "axios";
import { SUCCESS, WARNING, ERROR } from "../alerts/notifier";
import notify from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import { makeStyles } from "@material-ui/core/styles";
import AttachmentReader from "../attachments/AttachmentReader";
import AttachmentServices from "../attachments/AttachmentServices";
import AddIcon from '@material-ui/icons/Add';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import Tooltip from "@material-ui/core/Tooltip";

const useStyles = makeStyles(theme => ({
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
  buttonColor: {
    color: '#3498db !important'
  },
  errorText: {
    color: "red"
  }
}));

const AddAttachment = ({xref, sequence, processType, routingType, userInfo, handleSubmit, openAddAttachment, setOpenAddAttachment}) => {
  const classes = useStyles();

// const [open, setOpen] = useState(false);
  const [attachmentToInsert, setAttachmentToInsert] = useState(null);
  const [insertAttachmentDisabled, setInsertAttachmentDisabled] = useState(true)
  //const [attachmentTitle, setAttachmentTitle] = useState("");

  const [attachmentFileType, setAttachmentFileType] = useState("")
  const [attachmentFilename, setAttachmentFilename] = useState("")
  // const [attachmentComment, setAttachmentComment] = useState("")
  const [fieldsMissing, setFieldsMissing] = useState(false);
  const [titleInput, setTitleInput] = useState("");



  // const handleClickOpen = () => {
  //   setFieldsMissing(false)
  //   setAttachmentTitle("")
  //   setAttachmentComment("")
  //   setOpenAddAttachment(true);
  // };

  const handleClose = () => {
    setOpenAddAttachment(false);
  };

//   const changeRoutingType = (event) => {
//     setRoutingType(event.target.value)
//   }
  
//   const changeOverrideType = (event) => {
//     setOverrideType(event.target.value)
//   }

  const handleAddAttachment = () => {
    const attachmentsServices = new AttachmentServices(xref, sequence, processType, null, userInfo); // pass in null for routing type, we dont want to add that for a general xref attachment

    let attachmentTitle = document.getElementById("ATTACHMENT_TITLE").value.toUpperCase()
    let attachmentComment = document.getElementById("ATTACHMENT_COMMENT").value.toUpperCase()

    if(!attachmentTitle || !attachmentComment){
        setFieldsMissing(true)
    }
    else{
        attachmentsServices.insertAttachment(attachmentToInsert,attachmentTitle, attachmentComment, attachmentFilename, attachmentFileType).then((response) => {

        notify(response.data.message, SUCCESS);
        handleSubmit(xref)

        }).catch(error => {
          if (error.response.data.message) {
            notify(error.response.data.message, ERROR);
          }
          else {
            notify(error.toString(), ERROR);
          }
        })
    }
  }
  

  return (
    <>
 
        <Dialog
        open={openAddAttachment}
        onClose={handleClose}
        
        >
        <DialogTitle>Add Attachment</DialogTitle>
        <DialogContent>
        {fieldsMissing ? (
            <DialogContentText className={classes.errorText}>All fields must be filled in to add an attachment.</DialogContentText>

        )
        :
            null
        }

         <AttachmentReader setAttachmentFilename={setAttachmentFilename} setAttachmentToInsert={setAttachmentToInsert} setInsertAttachmentDisabled={setInsertAttachmentDisabled} setAttachmentFileType={setAttachmentFileType} titleInput={titleInput} setTitleInput={setTitleInput}/>
           
            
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
            id="ATTACHMENT_TITLE"
            label="Attachment Name"
            fullWidth
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 255 }}
            />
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
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 255 }}
            margin="dense"
            id="ATTACHMENT_COMMENT"
            label="Comment"
            fullWidth
            />
        
        <DialogActions>
        <Button onClick={handleClose}  classes={{ root: classes.buttonColor }}>
            Cancel
        </Button>
        <CustomButton text="Submit" onClick={handleAddAttachment} disabled={insertAttachmentDisabled}/>
        </DialogActions>
        </DialogContent>
        </Dialog>
        
    </>
  );
};

export default AddAttachment;
