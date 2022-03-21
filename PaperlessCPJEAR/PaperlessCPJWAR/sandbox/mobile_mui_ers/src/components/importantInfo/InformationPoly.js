import Box from "@material-ui/core/Box";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import InfoOutlined from "@material-ui/icons/InfoOutlined";
import React from "react";
import CustomLabelRowPoly from "../customShared/CustomLabelRowPoly";
import Tooltip from "@material-ui/core/Tooltip";

const PolySection = ({ bayDesignReq, stopLightStatus }) => {

  (stopLightStatus === "NA") && (stopLightStatus = "--"); //If poly stop light status has not been set yet service returns "NA".  Convert to "--" to match agreed pattern for displaying NA

  //If no poly bay design req data found from DXC service and tagged as failed then display red error in information section.
  if (!bayDesignReq.polyInstallReq && bayDesignReq.includes("ERROR:")) {
    return <Typography style={{ color: "red" }}>{bayDesignReq}</Typography>
  } else {
    return <>
      <Box p={.25}>
        <CustomLabelRowPoly
          label="DESIGN SPACE T1"
          labelData={bayDesignReq.polyInstallReq.designSpace1}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="MINIMUM NEUTRON SHLD THK T1"
          labelData={bayDesignReq.polyInstallReq.minNeutronShieldThickness1}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="NO. OF SPACER WASHER LAYERS T1"
          labelData={bayDesignReq.polyInstallReq.washerLayers1}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="DESIGN SPACE T2"
          labelData={bayDesignReq.polyInstallReq.designSpace2}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="MINIMUM NEUTRON SHLD THK T2"
          labelData={bayDesignReq.polyInstallReq.minNeutronShieldThickness2}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="NO. OF SPACER WASHER LAYERS T2"
          labelData={bayDesignReq.polyInstallReq.washerLayers2}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="DESIGN SPACE T3"
          labelData={bayDesignReq.polyInstallReq.designSpace3}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="MINIMUM NEUTRON SHLD THK T3"
          labelData={bayDesignReq.polyInstallReq.minNeutronShieldThickness3}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="NO. OF SPACER WASHER LAYERS T3"
          labelData={bayDesignReq.polyInstallReq.washerLayers3}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="REMARKS"
          labelData={bayDesignReq.polyInstallReq.remarks}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="INSTALLATION METHOD"
          labelData={bayDesignReq.polyInstallReq.installMethod}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="PPC"
          labelData={bayDesignReq.polyInstallReq.ppcCode}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="Bay Status"
          labelData={bayDesignReq.polyInstallReq.bayStatus}
          longerLabel={true}
          />
        <CustomLabelRowPoly
          label="POLY STOP LIGHT STATUS"
          labelData={stopLightStatus}
          longerLabel={true}
          />
      </Box>
    </>
  }
  
}

const InformationPoly = ({ infoPlusCPJ, bayDesignReq, stopLightStatus }) => {

  if (infoPlusCPJ && bayDesignReq) {
    return (
      <>
        <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
          <ExpansionPanelSummary expandIcon={
            <Tooltip title="Hide/Show" placement="bottom">
              <ExpandMoreIcon />
            </Tooltip>
          }>
            <InfoOutlined style={{ marginRight: "10px" }} />
            <Typography variant="h6">Information</Typography>
          </ExpansionPanelSummary>

          <Box p={1.5}>
            <Grid container direction="row" >
              <Box p={.25}>
                <CustomLabelRowPoly
                  label="LEAD TRADE"
                  labelData={infoPlusCPJ.leadTrade}
                />
                <CustomLabelRowPoly
                  label="ORDER"
                  labelData={infoPlusCPJ.order}
                />
                <CustomLabelRowPoly
                  label="PARENT PART"
                  labelData={infoPlusCPJ.parentPart}
                />
                <CustomLabelRowPoly
                  label="SYSTEM TYPE"
                  labelData={infoPlusCPJ.systemType}
                />
                <CustomLabelRowPoly
                  label="ER 1/LIA 1/DET DWG"
                  labelData={infoPlusCPJ.er1 ? infoPlusCPJ.er1 : infoPlusCPJ.drawing}
                />
                <CustomLabelRowPoly
                  label="NQC/NON"
                  labelData={infoPlusCPJ.nqcnon}
                />
                <CustomLabelRowPoly
                  label="NUC T"
                  labelData={infoPlusCPJ.systemType}
                />
                <CustomLabelRowPoly
                  label="FR-1"
                  labelData={infoPlusCPJ.fr1}
                />
                <CustomLabelRowPoly
                  label="FR-2"
                  labelData={infoPlusCPJ.fr2}
                />
                <CustomLabelRowPoly
                  label="WAD-1"
                  labelData={infoPlusCPJ.wad1}
                />
                <CustomLabelRowPoly
                  label="WAD-2"
                  labelData={infoPlusCPJ.wad2}
                />
                <CustomLabelRowPoly
                  label="LOC"
                  labelData={infoPlusCPJ.loc}
                />
                <CustomLabelRowPoly
                  label="LEVEL"
                  labelData={infoPlusCPJ.level}
                />
              </Box>
              <Box p={.25}>
                <CustomLabelRowPoly
                  label="PART 1"
                  labelData={infoPlusCPJ.part1}
                />
                <CustomLabelRowPoly
                  label="PART 2"
                  labelData={infoPlusCPJ.part2}
                />
                <CustomLabelRowPoly
                  label="PART 3"
                  labelData={infoPlusCPJ.part3}
                />
                <CustomLabelRowPoly
                  label="SECONDARY ID"
                  labelData={infoPlusCPJ.secondaryId}
                />
                <CustomLabelRowPoly
                  label="SEC ID EXT"
                  labelData={infoPlusCPJ.secondaryIdExt}
                />
                <CustomLabelRowPoly
                  label="REMARKS"
                  labelData="???"
                />
                <CustomLabelRowPoly
                  label="IC1"
                  labelData={infoPlusCPJ.ic1}
                />
                <CustomLabelRowPoly
                  label="IC2"
                  labelData={infoPlusCPJ.ic2}
                />
                <CustomLabelRowPoly
                  label="ER 1/LIA 1/DET DWG"
                  labelData={infoPlusCPJ.er1 ? infoPlusCPJ.er1 : infoPlusCPJ.drawing}
                />
                <CustomLabelRowPoly
                  label="ER/LIA 2"
                  labelData={infoPlusCPJ.er2}
                />
                <CustomLabelRowPoly
                  label="ER/LIA 3"
                  labelData={infoPlusCPJ.er3}
                />
                <CustomLabelRowPoly
                  label="ER/LIA 4"
                  labelData={infoPlusCPJ.er4}
                />
              </Box>
              <Box p={.25}>
                <CustomLabelRowPoly
                  label="NEXT JOB"
                  labelData={infoPlusCPJ.nextJob}
                />
                <CustomLabelRowPoly
                  label="SWSS STATUS"
                  labelData={infoPlusCPJ.swssStatus}
                />
                <CustomLabelRowPoly
                  label="ERS STATUS"
                  labelData={infoPlusCPJ.openStatus}
                />
                <CustomLabelRowPoly
                  label="SAT DATE"
                  labelData={infoPlusCPJ.satDate}
                />
              </Box>

              <PolySection bayDesignReq={bayDesignReq} stopLightStatus={stopLightStatus} />
            </Grid>
            <CustomLabelRowPoly
              label="ADDITIONAL REQUIREMENTS"
              labelData={infoPlusCPJ.additionalReq}
            />
          </Box>
        </ExpansionPanel>
      </>
    );
  } else {
    return null;
  }
};

export default InformationPoly;
