import ImageList from "@material-ui/core/ImageList";
import ImageListItem from "@material-ui/core/ImageListItem";
import GetAppIcon from '@material-ui/icons/GetApp';
import DeleteIcon from '@material-ui/icons/Delete';
import RemoveIcon from '@material-ui/icons/Remove';
import RemoveCircleOutlineTwoToneIcon from '@material-ui/icons/RemoveCircleOutlineTwoTone';
import InfoIcon from '@material-ui/icons/Info';
import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import AttachmentDetailsPopup from "../attachments/AttachmentDetailsPopup";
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

const AttachmentsSignDrawerDisplay = ({ xref, sequence, processType, routingType, userInfo, handleSubmit, attachmentOQEs, setAttachmentOQEs, removeAttachmentReference }) => {

  const attachmentsContent = (attachment) => {

    const titleDisplay = attachment.attachmentTitle&&attachment.attachmentTitle.length < 20 ? attachment.attachmentTitle : `${attachment.attachmentTitle.substring(0, 20).trim()}...`

    return (
        <Grid container>
          <Tooltip title="Remove Attachment">
            <IconButton style={{ marginRight: "10px" }}>
              <RemoveCircleOutlineTwoToneIcon onClick={() => removeAttachmentReference(attachmentOQEs, attachment)} />
            </IconButton>
          </Tooltip>
          <Typography style={{fontSize: ".8rem", fontWeight: "bold", marginTop: "1rem"}}>
          {/* <Typography style={{fontSize: "1rem", fontWeight: "bold", font: "serif", color: "#5F5F5F", marginTop: "1rem"}}> */}
          {titleDisplay}
          </Typography>
          <AttachmentDetailsPopup attachment={attachment} />
        </Grid>
    );
  }

  const show = () => {

    const attachmentsList = []

    attachmentOQEs && attachmentOQEs.map((attachment, index) => {

      // console.table(attachment)
      // const name = a && a.attachmentTitle;
      // const comment = a && a.attachmentComment;

      attachmentsList.push(
        <Grid item key={index}>
          <Grid container direction="row">
            {attachmentsContent(attachment)}
          </Grid>
        </Grid>
      )

    })
    return attachmentsList;
  }


  return (
    <>
        {show()}
    </>
  );
};

export default AttachmentsSignDrawerDisplay;
