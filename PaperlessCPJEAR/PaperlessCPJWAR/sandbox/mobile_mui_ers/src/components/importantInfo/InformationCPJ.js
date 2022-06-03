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

const InformationCPJ = ({ infoPlusCPJ }) => {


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

  if (infoPlusCPJ) {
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

                  <Tab style={{fontSize: "16px"}} label="Information" {...a11yProps(0)} />
                  <Tab style={{fontSize: "16px"}} label="PMI Views Images" {...a11yProps(1)} />
                  <Tab style={{fontSize: "16px"}} label="PMI Views Lists" {...a11yProps(2)} />
                </Tabs>

              }
            />

          </AccordionSummary>

          <Box p={1.5}>

            <TabPanel value={tabIndex} index={0}>
              <Grid container direction="row" >
                <Box p={.25}>
                  <CustomLabelDataRow
                    label="Lead Trade"
                    labelData={infoPlusCPJ.leadTrade}
                  />
                  <CustomLabelDataRow
                    label="Order"
                    labelData={infoPlusCPJ.order}
                  />
                  <CustomLabelDataRow
                    label="Parent Part"
                    labelData={infoPlusCPJ.parentPart}
                  />
                  <CustomLabelDataRow
                    label="Quantity"
                    labelData={infoPlusCPJ.quantity}
                  />
                  <CustomLabelDataRow
                    label="Weld Spec"
                    labelData={infoPlusCPJ.weldSpec}
                  />
                  <CustomLabelDataRow
                    label="NQC/NON"
                    labelData={infoPlusCPJ.nqcnon}
                  />
                  <CustomLabelDataRow
                    label="Joint Design"
                    labelData={infoPlusCPJ.jointDesignation}
                  />
                  <CustomLabelDataRow
                    label="Joint Type"
                    labelData={infoPlusCPJ.jointType}
                  />
                  <CustomLabelDataRow
                    label="Joint Rev"
                    labelData={infoPlusCPJ.jointRev}
                  />
                  <CustomLabelDataRow
                    label="IC1"
                    labelData={infoPlusCPJ.ic1}
                  />
                  <CustomLabelDataRow
                    label="IC2"
                    labelData={infoPlusCPJ.ic2}
                  />
                  <CustomLabelDataRow
                    label="Subsafe"
                    labelData={infoPlusCPJ.subSafe}
                  />
                  <CustomLabelDataRow
                    label="DSS-SOC"
                    labelData={infoPlusCPJ.dsssoc}
                  />
                </Box>
                <Box p={.25}>
                  <CustomLabelDataRow
                    label="Part 1"
                    labelData={infoPlusCPJ.part1}
                  />
                  <CustomLabelDataRow
                    label="Thickness 1/ Pipe Size"
                    labelData={infoPlusCPJ.thickness1}
                  />
                  <CustomLabelDataRow
                    label="Material Type 1"
                    labelData={infoPlusCPJ.matlType1}
                  />
                  <CustomLabelDataRow
                    label="UF Material Type 1"
                    labelData={infoPlusCPJ.ufMatlType1}
                  />
                  <CustomLabelDataRow
                    label="Material Level 1"
                    labelData={infoPlusCPJ.matlLevel1}
                  />
                  <CustomLabelDataRow
                    label="Joint MIC Level"
                    labelData={infoPlusCPJ.jointMicLevel}
                  />
                  <CustomLabelDataRow
                    label="Secondary ID"
                    labelData={infoPlusCPJ.secondaryId}
                  />
                  <CustomLabelDataRow
                    label="Sec ID Ext"
                    labelData={infoPlusCPJ.secondaryIdExt}
                  />
                  <CustomLabelDataRow
                    label="SWSS Status"
                    labelData={infoPlusCPJ.swssStatus}
                  />
                  <CustomLabelDataRow
                    label="ERS Status"
                    labelData={infoPlusCPJ.openStatus}
                  />
                  <CustomLabelDataRow
                    label="CPJ Status"
                    labelData={infoPlusCPJ.cpjStatus}
                  />
                  <CustomLabelDataRow
                    label="Next Job"
                    labelData={infoPlusCPJ.nextJob}
                  />
                  <CustomLabelDataRow
                    label="SAT Date"
                    labelData={infoPlusCPJ.satDate}
                  />
                </Box>
                <Box p={.25}>
                  <CustomLabelDataRow
                    label="Part 2"
                    labelData={infoPlusCPJ.part2}
                  />
                  <CustomLabelDataRow
                    label="Thickness 2/ Wall Dmt"
                    labelData={infoPlusCPJ.thickness2}
                  />
                  <CustomLabelDataRow
                    label="Material Type 2"
                    labelData={infoPlusCPJ.matlType2}
                  />
                  <CustomLabelDataRow
                    label="UF Material Type 2"
                    labelData={infoPlusCPJ.ufMatlType2}
                  />
                  <CustomLabelDataRow
                    label="Material Level 2"
                    labelData={infoPlusCPJ.matlLevel2}
                  />
                  <CustomLabelDataRow
                    label="ER 1/LIA 1/DET DWG"
                    labelData={infoPlusCPJ.er1 ? infoPlusCPJ.er1 : infoPlusCPJ.drawing}
                  />
                  <CustomLabelDataRow
                    label="ER/LIA 2"
                    labelData={infoPlusCPJ.er2}
                  />
                  <CustomLabelDataRow
                    label="ER/LIA 3"
                    labelData={infoPlusCPJ.er3}
                  />
                  <CustomLabelDataRow
                    label="ER/LIA 4"
                    labelData={infoPlusCPJ.er4}
                  />
                  <CustomLabelDataRow
                    label="FR-1"
                    labelData={infoPlusCPJ.fr1}
                  />
                  <CustomLabelDataRow
                    label="FR-2"
                    labelData={infoPlusCPJ.fr2}
                  />
                  <CustomLabelDataRow
                    label="LOC"
                    labelData={infoPlusCPJ.loc}
                  />
                  <CustomLabelDataRow
                    label="Level"
                    labelData={infoPlusCPJ.level}
                  />

                </Box>
                <Box p={.25}>
                  <CustomLabelDataRow
                    label="VT"
                    labelData={infoPlusCPJ.vtNdt}
                  />
                  <CustomLabelDataRow
                    label="VT Root"
                    labelData={infoPlusCPJ.vtroot}
                  />
                  <CustomLabelDataRow
                    label="VT Final"
                    labelData={infoPlusCPJ.vtfinal}
                  />
                  <CustomLabelDataRow
                    label="MT"
                    labelData={infoPlusCPJ.mtNdt}
                  />
                  <CustomLabelDataRow
                    label="MT Root"
                    labelData={infoPlusCPJ.mtroot}
                  />
                  <CustomLabelDataRow
                    label="MT Final"
                    labelData={infoPlusCPJ.mtfinal}
                  />
                  <CustomLabelDataRow
                    label="PT"
                    labelData={infoPlusCPJ.ptNdt}
                  />
                  <CustomLabelDataRow
                    label="PT Root"
                    labelData={infoPlusCPJ.ptroot}
                  />
                  <CustomLabelDataRow
                    label="PT Final"
                    labelData={infoPlusCPJ.ptfinal}
                  />
                  {/*<CustomLabelDataRow
                label=""//"5X"
                labelData={""}
              />*/}
                  <CustomLabelDataRow
                    label="5X Root"
                    labelData={infoPlusCPJ.fiveXroot}
                  //hideIfEmpty="true"
                  />
                  <CustomLabelDataRow
                    label="5X Final"
                    labelData={infoPlusCPJ.fiveXfinal}
                  //hideIfEmpty="true"
                  />
                  <CustomLabelDataRow
                    label="Intermediate"
                    labelData={infoPlusCPJ.intermediate}
                  />

                </Box>
                <Box p={.25}>
                  <CustomLabelDataRow
                    label="RT"
                    labelData={infoPlusCPJ.rt}
                  />
                  <CustomLabelDataRow
                    label="RT Deg"
                    labelData={infoPlusCPJ.rtdeg}
                  //hideIfEmpty="true"
                  />
                  <CustomLabelDataRow
                    label="UT"
                    labelData={infoPlusCPJ.ut}
                  />
                  <CustomLabelDataRow
                    label="JSI Remarks 1"
                    labelData={infoPlusCPJ.jsiRemarks1}
                  />
                  <CustomLabelDataRow
                    label="JSI Remarks 2"
                    labelData={infoPlusCPJ.jsiRemarks2}
                  />
                  <CustomLabelDataRow
                    label="JSI Remarks 3"
                    labelData={infoPlusCPJ.jsiRemarks3}
                  />
                  <CustomLabelDataRow
                    label="Special Attribute 1"
                    labelData={infoPlusCPJ.textAttr1}
                  //hideIfEmpty="true"
                  />
                  <CustomLabelDataRow
                    label="Special Attribute 2"
                    labelData={infoPlusCPJ.textAttr2}
                  //hideIfEmpty="true"
                  />
                  <CustomLabelDataRow
                    label="Special Attribute 3"
                    labelData={infoPlusCPJ.textAttr3}
                  //hideIfEmpty="true"
                  />
                  <CustomLabelDataRow
                    label="Special Attribute 4"
                    labelData={infoPlusCPJ.textAttr4}
                  //hideIfEmpty="true"
                  />
                  <CustomLabelDataRow
                    label="Additional Requirements"
                    labelData={infoPlusCPJ.additionalReq}
                  />
                  <CustomLabelDataRow
                    label="System Type"
                    labelData={infoPlusCPJ.systemType}
                  />
                </Box>

              </Grid>
            </TabPanel>

              {/*TODO, Hard Coded to testing XREFS for now. */}

            <TabPanel value={tabIndex} index={1}>
              {/* <PMITabView xref={"54121"} tab={1}/> */}
              <PMITabView xref={"65X5S"} tab={1}/>
            </TabPanel>
            <TabPanel value={tabIndex} index={2}>
              <PMITabView xref={"54121"} tab={2}/>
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

export default InformationCPJ;
