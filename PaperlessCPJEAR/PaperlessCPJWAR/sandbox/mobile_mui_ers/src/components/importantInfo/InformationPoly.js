import Box from "@material-ui/core/Box";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import React from "react";
import CustomLabelRowPoly from "../customShared/CustomLabelRowPoly";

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

const InformationPoly = ({ InfoExtra, bayDesignReq, stopLightStatus }) => {

  if (InfoExtra && bayDesignReq) {
    return (
      <>
        <Box p={1.5}>
          <Grid container direction="row" >
            <Box p={.25}>
              <CustomLabelRowPoly
                label="LEAD TRADE"
                labelData={InfoExtra.leadTrade}
              />
              <CustomLabelRowPoly
                label="ORDER"
                labelData={InfoExtra.order}
              />
              <CustomLabelRowPoly
                label="PARENT PART"
                labelData={InfoExtra.parentPart}
              />
              <CustomLabelRowPoly
                label="SYSTEM TYPE"
                labelData={InfoExtra.systemType}
              />
              <CustomLabelRowPoly
                label="ER 1/LIA 1/DET DWG"
                labelData={InfoExtra.er1 ? InfoExtra.er1 : InfoExtra.drawing}
              />
              <CustomLabelRowPoly
                label="NQC/NON"
                labelData={InfoExtra.nqcnon}
              />
              <CustomLabelRowPoly
                label="NUC T"
                labelData={InfoExtra.systemType}
              />
              <CustomLabelRowPoly
                label="FR-1"
                labelData={InfoExtra.fr1}
              />
              <CustomLabelRowPoly
                label="FR-2"
                labelData={InfoExtra.fr2}
              />
              <CustomLabelRowPoly
                label="WAD-1"
                labelData={InfoExtra.wad1}
              />
              <CustomLabelRowPoly
                label="WAD-2"
                labelData={InfoExtra.wad2}
              />
              <CustomLabelRowPoly
                label="LOC"
                labelData={InfoExtra.loc}
              />
              <CustomLabelRowPoly
                label="LEVEL"
                labelData={InfoExtra.level}
              />
            </Box>
            <Box p={.25}>
              <CustomLabelRowPoly
                label="PART 1"
                labelData={InfoExtra.part1}
              />
              <CustomLabelRowPoly
                label="PART 2"
                labelData={InfoExtra.part2}
              />
              <CustomLabelRowPoly
                label="PART 3"
                labelData={InfoExtra.part3}
              />
              <CustomLabelRowPoly
                label="SECONDARY ID"
                labelData={InfoExtra.secondaryId}
              />
              <CustomLabelRowPoly
                label="SEC ID EXT"
                labelData={InfoExtra.secondaryIdExt}
              />
              <CustomLabelRowPoly
                label="REMARKS"
                labelData="???"
              />
              <CustomLabelRowPoly
                label="IC1"
                labelData={InfoExtra.ic1}
              />
              <CustomLabelRowPoly
                label="IC2"
                labelData={InfoExtra.ic2}
              />
              <CustomLabelRowPoly
                label="ER 1/LIA 1/DET DWG"
                labelData={InfoExtra.er1 ? InfoExtra.er1 : InfoExtra.drawing}
              />
              <CustomLabelRowPoly
                label="ER/LIA 2"
                labelData={InfoExtra.er2}
              />
              <CustomLabelRowPoly
                label="ER/LIA 3"
                labelData={InfoExtra.er3}
              />
              <CustomLabelRowPoly
                label="ER/LIA 4"
                labelData={InfoExtra.er4}
              />
            </Box>
            <Box p={.25}>
              <CustomLabelRowPoly
                label="NEXT JOB"
                labelData={InfoExtra.nextJob}
              />
              <CustomLabelRowPoly
                label="SWSS STATUS"
                labelData={InfoExtra.swssStatus}
              />
              <CustomLabelRowPoly
                label="ERS STATUS"
                labelData={InfoExtra.openStatus}
              />
              <CustomLabelRowPoly
                label="SAT DATE"
                labelData={InfoExtra.satDate}
              />
            </Box>

            <PolySection bayDesignReq={bayDesignReq} stopLightStatus={stopLightStatus} />
          </Grid>
          <CustomLabelRowPoly
            label="ADDITIONAL REQUIREMENTS"
            labelData={InfoExtra.additionalReq}
          />
        </Box>
      </>
    );
  } else {
    return null;
  }
};

export default InformationPoly;
