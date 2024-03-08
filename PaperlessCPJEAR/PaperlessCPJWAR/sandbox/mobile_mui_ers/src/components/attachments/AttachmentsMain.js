import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import Box from "@material-ui/core/Box";
import FormControlLabel from '@material-ui/core/FormControlLabel';
import { makeStyles } from "@material-ui/core/styles";
import Tab from '@material-ui/core/Tab';
import Tabs from '@material-ui/core/Tabs';
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import AttachmentIcon from '@material-ui/icons/Attachment';
// import AttachmentIcon from '@mui/icons-material/Attachment';
import PropTypes from 'prop-types';
import React, { useState } from "react";
import AttachmentsTabView from "../attachments/AttachmentsTabView";
import AttachmentServices from "../attachments/AttachmentServices";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";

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

const AttachmentsMain = ({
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
  isAuthorizedForAttDelete,
  isAuthorizedForAttAdd,
  attachments
}) => {

  const [tabIndex, setTabIndex] = useState(0);   //Initial Information default to first tab
  //const [attachments, setAttachments] = useState([]);

  const title = `Attachments (${attachments.length})`

  // React.useEffect(() => {

  //   const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);

  //   attachmentsServices.getAttachments().then((response) => {

  //     response && setAttachments(response);

  //   }).catch(error => {
  //     notify("Failed getting Attachments " + error.toString(), ERROR);
  //   })
  // }, []);


  const handleChange = (event, tabIndex) => {
    setTabIndex(tabIndex);
  };

  const useStyles = makeStyles((theme) => ({
    root: {
      flexGrow: 1,
      backgroundColor: theme.palette.background.paper,
    },
  }));

  if (InfoExtra) {
    return (
      <>
        <Accordion style={{ marginTop: "10px" }}>
          <AccordionSummary expandIcon={
            <Tooltip title="Hide/Show" placement="bottom">
              <ExpandMoreIcon />
            </Tooltip>
          }>
            <AttachmentIcon style={{ marginRight: "10px" }} />
            {/* <FormControlLabel
              aria-label="Acknowledge"
              onClick={(event) => event.stopPropagation()}
              onFocus={(event) => event.stopPropagation()}
              control={
                <Tabs
                  value={tabIndex}
                  onChange={handleChange}
                  indicatorColor="primary"
                  textColor="primary"
                  variant="scrollable"
                  scrollButtons="auto"
                  aria-label="scrollable auto tabs example"
                >
                  <Tab style={{ fontSize: "16px", color: "black"}} label={title}  {...a11yProps(0)} />
                </Tabs>

              }
            /> */}
            <Typography variant="h6"> {title}</Typography>

          </AccordionSummary>

          <Box p={1.5}>

            {/* <TabPanel value={tabIndex} index={0}> */}
              <AttachmentsTabView xref={xref} sequence={sequence} processType={processType} routingType={routingType} tab={0} attachments={attachments} userInfo={userInfo} handleSubmit={handleSubmit} isAuthorizedForAttDelete={isAuthorizedForAttDelete} isAuthorizedForAttAdd={isAuthorizedForAttAdd}/>
            {/* </TabPanel> */}
          </Box>
        </Accordion>
      </>
    );
  } else {
    return null;
  }
};

export default AttachmentsMain;
