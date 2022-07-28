import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import Box from "@material-ui/core/Box";
import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import AttachmentIcon from '@material-ui/icons/Attachment';
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
// import AttachmentIcon from '@mui/icons-material/Attachment';
import PropTypes from 'prop-types';
import React, { useState } from "react";
import notify, { ERROR } from "../alerts/notifier";
import AttachmentServices from "../attachments/AttachmentServices";
import AttachmentsSignDrawerDisplay from "../attachments/AttachmentsSignDrawerDisplay";
import AttachmentOQE from "../attachments/AttachmentOQE";
import StageAttachment from "../attachments/StageAttachment";
import CustomButton from "../customShared/CustomButton";


function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`scrollable-auto-tabpanel-${index}`}
      aria-labelledby={`scrollable-auto-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box p={3}>
          <Typography component={'span'}>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `scrollable-auto-tab-${index}`,
    'aria-controls': `scrollable-auto-tabpanel-${index}`,
  };
}

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    width: '100%',
    backgroundColor: theme.palette.background.paper,
  },
}));

const AttachmentsSignDrawer = ({
  componentTitle,
  xref,
  sequence,
  processType,
  routingType,
  Info,
  InfoExtra,
  bayDesignReqs,
  stopLightStatus,
  userInfo,
  handleSubmit,
  setAttachmentOQEs,
  attachmentOQEs,
  pendingSign,
}) => {

  const [tabIndex, setTabIndex] = useState(0);   //Initial Information default to first tab

  const title = componentTitle ? `${componentTitle} (${attachmentOQEs.length})` : `Attachments (${attachmentOQEs.length})`

  const [openAddAttachment, setOpenAddAttachment] = useState(false);
  const [refresh, setRefresh] = useState(false);

    React.useEffect(() => {

      const attachmentOQEsOriginal = pendingSign[0]&&pendingSign[0].oqesCollection.filter(oqe => oqe.oqeType === "ATTACHMENT_COLLECTION")

      const originalAttachments = []

      if(attachmentOQEsOriginal){

        attachmentOQEsOriginal.map((a, index) => {

          // attachmentId,
          // xref,
          // sequence,
          // processType,
          // routingType,
          // userInfo,
          // attachment,
          // attachmentTitle,
          // attachmentComment,
          // attachmentFilename,
          // attachmentType,
          // status,
          // modifiedBadge,
          // modifiedComment,
          // securityType,
          const attachmentOQE = new AttachmentOQE(a.attachmentId, xref, sequence, processType, routingType, userInfo, null, a.displayName, "AUE", a.name, null, "CORRECTIVE",userInfo.badge, "AUE Updated", null);

          originalAttachments.push(attachmentOQE.getServiceSideFormattedPayload())
        })

        setAttachmentOQEs(...attachmentOQEs, originalAttachments)
      }
    }, []);

  const handleOpenAddAttachment = () => {
    setOpenAddAttachment(true)
  }

  const handleRefresh = () => {
    setRefresh(!refresh)
  }

  const handleAddAllAttachments = () => {

    const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);

    attachmentOQEs && attachmentOQEs.map((a, index) => {

      const attachmentTitle = a.attachmentTitle;
      const attachmentComment = a.attachmentComment;
      const attachmentToInsert = a.attachmentToInsert;
      const attachmentFilename = a.attachmentFilename;

      attachmentsServices.insertAttachment(attachmentToInsert, attachmentTitle, attachmentComment, attachmentFilename).then((response) => {

        // notify(response.data.message, SUCCESS);
        console.log(`Added ${attachmentTitle} Succesfully? =${response.data.message}`)
        // handleSubmit(xref)

      }).catch(error => {
        if (error.response.data.message) {
          notify(error.response.data.message, ERROR);
        }
        else {
          notify(error.toString(), ERROR);
        }
      })

    });

    handleSubmit(xref);

  }

  const removeAttachmentReference = (attachmentOQEs, attachment) => {

    for (var i = 0; i < attachmentOQEs.length; i++) {
      if (attachmentOQEs[i].attachmentTitle === attachment.attachmentTitle) {

        //Identify a Corrective Sign Attachment vs normal new attachment.  Dereference if AUE
        if(attachment.status === "CORRECTIVE"){
          attachment.status = "DEACTIVATED";
        }
        else if(attachment.status !== "DEACTIVATED"){
          attachmentOQEs.splice(i, 1);
          i--;
        }
      }
    }
    handleRefresh();
  }

  const handleChange = (event, tabIndex) => {
    setTabIndex(tabIndex);
  };

  const useStyles = makeStyles((theme) => ({
    root: {
      flexGrow: 1,
      backgroundColor: theme.palette.background.paper,
    },
  }));

  return (
    <>
      <Grid container direction="row">
        <AttachmentIcon style={{ marginRight: "10px" }} />
        <Typography variant="h6"> {title}</Typography>

        <Grid container direction="column">
          <AttachmentsSignDrawerDisplay xref={xref} sequence={sequence} processType={processType} routingType={routingType} userInfo={userInfo} handleSubmit={handleSubmit} attachmentOQEs={attachmentOQEs} setAttachmentOQEs={setAttachmentOQEs} removeAttachmentReference={removeAttachmentReference} />

          <CustomButton
            text="Add Attachment"
            onClick={handleOpenAddAttachment}
          />
        </Grid>

        {openAddAttachment && <StageAttachment
          xref={xref}
          sequence={sequence}
          processType={processType}
          routingType={routingType}
          userInfo={userInfo}
          handleSubmit={handleSubmit}
          openAddAttachment={openAddAttachment}
          setOpenAddAttachment={setOpenAddAttachment}
          attachmentOQEs={attachmentOQEs}
          setAttachmentOQEs={setAttachmentOQEs}
        />}
      </Grid>
    </>
  );
};

export default AttachmentsSignDrawer;
