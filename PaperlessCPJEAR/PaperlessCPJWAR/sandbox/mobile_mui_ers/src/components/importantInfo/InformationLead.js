import Box from "@material-ui/core/Box";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import React from "react";
import CustomLabelRowPoly from "../customShared/CustomLabelRowPoly";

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

const InformationLead = ({ InfoExtra, bayDesignReq }) => {
  if (InfoExtra) {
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
                label="SYSTEM TYPE"
                labelData={InfoExtra.systemType}
              />
              <CustomLabelRowPoly
                label="NQC/NON"
                labelData={InfoExtra.nqcnon}
              />
              <Quantity bayDesignReq={bayDesignReq} />
              <CustomLabelRowPoly
                label="FR-1"
                labelData={InfoExtra.fr1}
              />
              <CustomLabelRowPoly
                label="WAD-1"
                labelData={InfoExtra.wad1}
              />
              <CustomLabelRowPoly
                label="FR-2"
                labelData={InfoExtra.fr2}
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
              <CustomLabelRowPoly
                label="SHEET"
                labelData={InfoExtra.sheet}
              />
              <CustomLabelRowPoly
                label="ZONE"
                labelData={InfoExtra.zone}
              />
              <CustomLabelRowPoly
                label="ADDITIONAL REQUIREMENTS"
                labelData={InfoExtra.additionalReq}
              />
            </Box>
            <Box p={.25}>
              <CustomLabelRowPoly
                label="PARENT PART"
                labelData={InfoExtra.parentPart}
              />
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
              <CustomLabelRowPoly
                label="NDT - VT"
                labelData={InfoExtra.vtNdt}
              />
            </Box>
            <Box p={.25}>
              <LeadHalfColumn bayDesignReq={bayDesignReq} />
              <CustomLabelRowPoly
                label="NEXT JOB"
                labelData={InfoExtra.nextJob}
                longerLabel={true}
              />
              <CustomLabelRowPoly
                label="SWSS STATUS"
                labelData={InfoExtra.swssStatus}
                longerLabel={true}
              />
              <CustomLabelRowPoly
                label="ERS STATUS"
                labelData={InfoExtra.openStatus}
                longerLabel={true}
              />
              <CustomLabelRowPoly
                label="SAT DATE"
                labelData={InfoExtra.satDate}
                longerLabel={true}
              />
            </Box>

            <LeadColumn2 bayDesignReq={bayDesignReq} />

          </Grid>
        </Box>
      </>
    );
  } else {
    return null;
  }
};

export default InformationLead;
