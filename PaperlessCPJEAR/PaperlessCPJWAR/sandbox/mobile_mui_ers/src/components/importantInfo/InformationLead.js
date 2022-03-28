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

const Quantity = ({ bayDesignReq }) => {
  if (!bayDesignReq.leadInstallReq && bayDesignReq.includes("ERROR:")) {
    return <></>
  } else {
    return <>
      <CustomLabelRowPoly
        label="QUANTITY"
        labelData={bayDesignReq.leadInstallReq.quantity}
        longerLabel={false}
      />
    </>
  }
}

const LeadHalfColumn = ({ bayDesignReq }) => {
  if (!bayDesignReq.leadInstallReq && bayDesignReq.includes("ERROR:")) {
    return <></>
  } else {
    return <>
      <CustomLabelRowPoly
        label="PANEL NO."
        labelData={bayDesignReq.leadInstallReq.panelNum}
        longerLabel={true}
      />
      <CustomLabelRowPoly
        label="CAST LEAD THICKNESS"
        labelData={bayDesignReq.leadInstallReq.castLeadThickness}
        longerLabel={true}
      />
      <CustomLabelRowPoly
        label="TELLURIUM ALLOY LEAD THICKNESS"
        labelData={bayDesignReq.leadInstallReq.teAlloyLeadThickness}
        longerLabel={true}
      />
      <CustomLabelRowPoly
        label="EXCLUSION OF INSPECTION PANEL SIDE"
        labelData={bayDesignReq.leadInstallReq.exclusionInspPanelSide}
        longerLabel={true}
      />
      <CustomLabelRowPoly
        label="CHANGE DOC"
        labelData={bayDesignReq.leadInstallReq.changeDoc}
        longerLabel={true}
      />
      <CustomLabelRowPoly
        label="LAST MOD USER"
        labelData={bayDesignReq.leadInstallReq.lastModUser}
        longerLabel={true}
      />
      <CustomLabelRowPoly
        label="LAST MOD DATE"
        labelData={bayDesignReq.leadInstallReq.lastModDate}
        longerLabel={true}
      />
      <CustomLabelRowPoly
        label="COMMENT"
        labelData={bayDesignReq.leadInstallReq.comment}
        longerLabel={true}
      />
      <CustomLabelRowPoly
        label=""
        labelData={""}
        longerLabel={true}
      />
    </>
  }
}

const LeadColumn2 = ({ bayDesignReq }) => {

  //If no poly bay design req data found from DXC service and tagged as failed then display red error in information section.
  if (!bayDesignReq.leadInstallReq && bayDesignReq.includes("ERROR:")) {
    return <Typography style={{ color: "red" }}>{bayDesignReq}</Typography>
  } else {
    return <>
      <Box p={.25}>
        <CustomLabelRowPoly
          label="SIDE 1 DETAIL NO."
          labelData={bayDesignReq.leadInstallReq.side1DetailNum}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 1 JOINT SURFACE INDEX"
          labelData={bayDesignReq.leadInstallReq.side1Jsi}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 2 DETAIL NO."
          labelData={bayDesignReq.leadInstallReq.side2DetailNum}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 2 JOINT SURFACE INDEX"
          labelData={bayDesignReq.leadInstallReq.side2Jsi}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 3 DETAIL NO."
          labelData={bayDesignReq.leadInstallReq.side3DetailNum}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 3 JOINT SURFACE INDEX"
          labelData={bayDesignReq.leadInstallReq.side3Jsi}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 4 DETAIL NO."
          labelData={bayDesignReq.leadInstallReq.side4DetailNum}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 4 JOINT SURFACE INDEX"
          labelData={bayDesignReq.leadInstallReq.side4Jsi}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 5 DETAIL NO."
          labelData={bayDesignReq.leadInstallReq.side5DetailNum}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 5 JOINT SURFACE INDEX"
          labelData={bayDesignReq.leadInstallReq.side5Jsi}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 6 DETAIL NO."
          labelData={bayDesignReq.leadInstallReq.side6DetailNum}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="SIDE 6 JOINT SURFACE INDEX"
          labelData={bayDesignReq.leadInstallReq.side6Jsi}
          longerLabel={true}
        />
        <CustomLabelRowPoly
          label="REMARKS"
          labelData={bayDesignReq.leadInstallReq.remarks}
          longerLabel={true}
        />
      </Box>
    </>
  }

}

const InformationLead = ({ infoPlusCPJ, bayDesignReq }) => {
  if (infoPlusCPJ) {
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
                  label="SYSTEM TYPE"
                  labelData={infoPlusCPJ.systemType}
                />
                <CustomLabelRowPoly
                  label="NQC/NON"
                  labelData={infoPlusCPJ.nqcnon}
                />
                <Quantity bayDesignReq={bayDesignReq} />
                <CustomLabelRowPoly
                  label="FR-1"
                  labelData={infoPlusCPJ.fr1}
                />
                <CustomLabelRowPoly
                  label="WAD-1"
                  labelData={infoPlusCPJ.wad1}
                />
                <CustomLabelRowPoly
                  label="FR-2"
                  labelData={infoPlusCPJ.fr2}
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
                <CustomLabelRowPoly
                  label="SHEET"
                  labelData={infoPlusCPJ.sheet}
                />
                <CustomLabelRowPoly
                  label="ZONE"
                  labelData={infoPlusCPJ.zone}
                />
                <CustomLabelRowPoly
                  label="ADDITIONAL REQUIREMENTS"
                  labelData={infoPlusCPJ.additionalReq}
                />
              </Box>
              <Box p={.25}>
                <CustomLabelRowPoly
                  label="PARENT PART"
                  labelData={infoPlusCPJ.parentPart}
                />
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
                <CustomLabelRowPoly
                  label="NDT - VT"
                  labelData={infoPlusCPJ.vtNdt}
                />
              </Box>
              <Box p={.25}>
                <LeadHalfColumn bayDesignReq={bayDesignReq} />
                <CustomLabelRowPoly
                  label="NEXT JOB"
                  labelData={infoPlusCPJ.nextJob}
                  longerLabel={true}
                />
                <CustomLabelRowPoly
                  label="SWSS STATUS"
                  labelData={infoPlusCPJ.swssStatus}
                  longerLabel={true}
                />
                <CustomLabelRowPoly
                  label="ERS STATUS"
                  labelData={infoPlusCPJ.openStatus}
                  longerLabel={true}
                />
                <CustomLabelRowPoly
                  label="SAT DATE"
                  labelData={infoPlusCPJ.satDate}
                  longerLabel={true}
                />
              </Box>

              <LeadColumn2 bayDesignReq={bayDesignReq} />

            </Grid>
          </Box>
        </ExpansionPanel>
      </>
    );
  } else {
    return null;
  }
};

export default InformationLead;
