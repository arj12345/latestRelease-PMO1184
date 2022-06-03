import Box from "@material-ui/core/Box";
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import InfoOutlined from "@material-ui/icons/InfoOutlined";
import React from "react";
import CustomLabelDataRow from "../customShared/CustomLabelDataRow";
import Tooltip from "@material-ui/core/Tooltip";
import FormControlLabel from '@material-ui/core/FormControlLabel';
import PMITabView from "../pmi/PMITabView";

import { makeStyles } from "@material-ui/core/styles";

import PropTypes from 'prop-types';
import InformationContentManager from "./InformationContentManager";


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
          <Typography>{children}</Typography>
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

const InformationMainTabs = ({
  xref,
  processType,
  Info,
  InfoExtra,
  bayDesignReqs,
  stopLightStatus
}) => {

  const [tabIndex, setTabIndex] = React.useState(0);   //INitial Information default to first tab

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
        <Accordion defaultExpanded style={{ marginTop: "10px" }}>
          <AccordionSummary expandIcon={
            <Tooltip title="Hide/Show" placement="bottom">
              <ExpandMoreIcon />
            </Tooltip>
          }>
            <InfoOutlined style={{ marginRight: "10px" }} />
            {/* <Typography variant="h6">Information</Typography> */}
            {/* <Tabs value={value} onChange={handleChange} aria-label="simple tabs example"> */}
            <FormControlLabel
              aria-label="Acknowledge"
              onClick={(event) => event.stopPropagation()}
              onFocus={(event) => event.stopPropagation()}
              // control={<Checkbox />}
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
                  {/* <Typography variant="h6"> {title}</Typography> */}

                  <Tab style={{ fontSize: "16px" }} label="Information" {...a11yProps(0)} />
                  <Tab style={{ fontSize: "16px" }} label="PMI Views Images" {...a11yProps(1)} />
                  <Tab style={{ fontSize: "16px" }} label="PMI Views Lists" {...a11yProps(2)} />
                </Tabs>

              }
            />

          </AccordionSummary>

          <Box p={1.5}>

            <TabPanel value={tabIndex} index={0}>
              <InformationContentManager
                processType={processType}
                Info={Info}
                InfoExtra={InfoExtra}
                bayDesignReqs={bayDesignReqs}
                stopLightStatus={stopLightStatus}
              />
            </TabPanel>
            
            {/*TODO, Hard Coded to testing XREFS for now. */}
            <TabPanel value={tabIndex} index={1}>
              {/* <PMITabView xref={"54121"} tab={1}/> */}
              <PMITabView xref={"65X5S"} tab={1} />
            </TabPanel>
            <TabPanel value={tabIndex} index={2}>
              <PMITabView xref={"54121"} tab={2} />
              {/* <PMITabView xref={"65X5S"} tab={2}/> */}
            </TabPanel>



          </Box>
        </Accordion>
      </>
    );
  } else {
    return null;
  }
};

export default InformationMainTabs;
