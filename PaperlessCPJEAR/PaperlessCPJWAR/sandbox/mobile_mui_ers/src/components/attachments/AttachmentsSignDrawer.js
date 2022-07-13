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
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import AttachmentServices from "../attachments/AttachmentServices";
import AttachmentsSignDrawerDisplay from "../attachments/AttachmentsSignDrawerDisplay";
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
  attachmentOQEs
}) => {

  const [tabIndex, setTabIndex] = useState(0);   //Initial Information default to first tab

  const title = `Attachments SD (${attachmentOQEs.length})`

  const [openAddAttachment, setOpenAddAttachment] = useState(false);
  const [refresh, setRefresh] = useState(false);

  const handleOpenAddAttachment = () => {
    setOpenAddAttachment(true)
  }

  const handleRefresh = () => {
    setRefresh(!refresh)
  }

  const handleAddAllAttachments = () => {

    const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);

    //     attachmentComment: "B"
    // attachmentFilename: "keyboard-shortcuts-windows.pdf"
    // attachmentTitle: "A"
    // attachmentToInsert: "data:application/pdf;base64,JVBERi0xLjcNCiW1tbW1D
    // processType: "P1"
    // routingType: "GRADE A"
    // sequence: "01"
    // userInfo: {badge: '908044', userid: 'eqacpjsign', givenname: '', initials: '', surname: 'eqacpjsign', …}
    // xref: "9ZU50"
    // [[Prototype]]: Object

    attachmentOQEs && attachmentOQEs.map((a, index) => {

      const attachmentTitle = a.attachmentTitle;
      const attachmentComment = a.attachmentComment;
      const attachmentToInsert = a.attachmentToInsert;
      const attachmentFilename = a.attachmentFilename;
debugger
      attachmentsServices.insertAttachment(attachmentToInsert, attachmentTitle, attachmentComment, attachmentFilename).then((response) => {

        notify(response.data.message, SUCCESS);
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

  }

  const removeAttachmentReference = (attachmentOQEs, name) => {

    for (var i = 0; i < attachmentOQEs.length; i++) {
      if (attachmentOQEs[i].attachmentTitle === name) {
        attachmentOQEs.splice(i, 1);
        i--;
      }
    }
    // setAttachmentOQEs(attachmentOQEs);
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
      <Accordion defaultExpanded style={{ marginTop: "10px" }}>
        <AccordionSummary expandIcon={
          <Tooltip title="Hide/Show" placement="bottom">
            <ExpandMoreIcon />
          </Tooltip>
        }>
          <AttachmentIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography>

        </AccordionSummary>

        <Box p={1.5}>
          {/* <AttachmentsTabView xref={xref} sequence={sequence} processType={processType} routingType={routingType} tab={0} attachments={attachments} userInfo={userInfo} handleSubmit={handleSubmit}/> */}

          <>
            <Grid container direction="column">
              <AttachmentsSignDrawerDisplay xref={xref} sequence={sequence} processType={processType} routingType={routingType} userInfo={userInfo} handleSubmit={handleSubmit} attachmentOQEs={attachmentOQEs} setAttachmentOQEs={setAttachmentOQEs} removeAttachmentReference={removeAttachmentReference} />

              <CustomButton
                noMargin={true}
                text="Add Attachment"
                onClick={handleOpenAddAttachment}
              />

              <CustomButton
                noMargin={true}
                text="Commit!!!"
                onClick={handleAddAllAttachments}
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

            {/* {openAddAttachment === true ? (
            <AddAttachment xref={xref} sequence={sequence} processType={processType} routingType={routingType} userInfo={userInfo} handleSubmit={handleSubmit} openAddAttachment={openAddAttachment} setOpenAddAttachment={setOpenAddAttachment}/>
          ) : null} */}
          </>

        </Box>
      </Accordion>
    </>
  );
};

export default AttachmentsSignDrawer;
