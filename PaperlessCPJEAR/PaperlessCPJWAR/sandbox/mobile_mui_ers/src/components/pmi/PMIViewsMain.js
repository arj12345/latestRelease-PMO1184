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
import PhotoCameraIcon from '@material-ui/icons/PhotoCamera';
import PropTypes from 'prop-types';
import React from "react";
import PMITabView from "../pmi/PMITabView";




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
        <Box p={3} style={{ paddingTop: "0px" }}>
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

const PMIViewsMain = ({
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
        <Accordion style={{ marginTop: "10px" }}>
          <AccordionSummary expandIcon={
            <Tooltip title="Hide/Show" placement="bottom">
              <ExpandMoreIcon />
            </Tooltip>
          }>
            <PhotoCameraIcon style={{ marginRight: "10px" }} />
            <FormControlLabel
              aria-label="Acknowledge"
              onClick={(event) => event.stopPropagation()}
              onFocus={(event) => event.stopPropagation()}
              control={
                <Tabs
                  value={tabIndex}
                  onChange={handleChange}
                  TabIndicatorProps={{ style: { backgroundColor: "black" } }}
                  variant="scrollable"
                  scrollButtons="auto"
                  aria-label="scrollable auto tabs example"
                >
                  <Tab style={{ fontSize: "16px" }} label="PMI Views" {...a11yProps(0)} />
                  <Tab style={{ fontSize: "16px" }} label="PMI List Views" {...a11yProps(1)} />
                </Tabs>

              }
            />

          </AccordionSummary>

          <Box p={1.5}>

            <TabPanel value={tabIndex} index={0}>
              <PMITabView xref={xref} tab={0} />
            </TabPanel>

            <TabPanel value={tabIndex} index={1}>
              <PMITabView xref={xref} tab={1} />
            </TabPanel>
          </Box>
        </Accordion>
      </>
    );
  } else {
    return null;
  }
};

export default PMIViewsMain;
