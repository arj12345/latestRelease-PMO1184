import { Grid, Paper, Toolbar, Typography, Divider, Box, Container } from "@material-ui/core/";
import React from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
// import CustomLabelRowPoly from "../customShared/CustomLabelRowPoly";

const LeadSectionColumn1 = ({ bayDesignReq }) => {
  if (!bayDesignReq && bayDesignReq.includes("ERROR:")) {
    return <></>
  } else {
    return <>
      <Box p={.25}>
        <RoutingsOQERow
          label="TELLURIUM ALLOY LEAD THICKNESS"
          labelData={bayDesignReq.teAlloyLeadThickness}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="EXCLUSION OF INSPECTION PANEL SIDE"
          labelData={bayDesignReq.exclusionInspPanelSide}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="PANEL NO."
          labelData={bayDesignReq.panelNum}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="PANEL VERSION"
          labelData={bayDesignReq.panelVerion}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="BAY STATUS"
          labelData={bayDesignReq.bayStatus}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="CAST LEAD THICKNESS"
          labelData={bayDesignReq.castLeadThickness}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="QUANTITY"
          labelData={bayDesignReq.quantity}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="CHANGE DOC"
          labelData={bayDesignReq.changeDoc}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="LAST MOD USER"
          labelData={bayDesignReq.lastModUser}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="LAST MOD DATE"
          labelData={bayDesignReq.lastModDate}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="COMMENT"
          labelData={bayDesignReq.comment}
          longerLabel={true}
        />
      </Box>
    </>
  }
}

const LeadSectionColumn2 = ({ bayDesignReq }) => {
  if (!bayDesignReq && bayDesignReq.includes("ERROR:")) {
    return <></>
  } else {
    return <>
      <Box p={.25}>
        <RoutingsOQERow
          label="SIDE 1 DETAIL NO."
          labelData={bayDesignReq.side1DetailNum}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 1 JSI"
          labelData={bayDesignReq.side1Jsi}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 2 DETAIL NO."
          labelData={bayDesignReq.side2DetailNum}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 2 JSI"
          labelData={bayDesignReq.side2Jsi}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 3 DETAIL NO."
          labelData={bayDesignReq.side3DetailNum}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 3 JSI"
          labelData={bayDesignReq.side3Jsi}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 4 DETAIL NO."
          labelData={bayDesignReq.side4DetailNum}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 4 JSI"
          labelData={bayDesignReq.side4Jsi}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 5 DETAIL NO."
          labelData={bayDesignReq.side5DetailNum}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 5 JSI"
          labelData={bayDesignReq.side5Jsi}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 6 DETAIL NO."
          labelData={bayDesignReq.side6DetailNum}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="SIDE 6 JSI"
          labelData={bayDesignReq.side6Jsi}
          longerLabel={true}
        />
        <RoutingsOQERow
          label="REMARKS"
          labelData={bayDesignReq.remarks}
          longerLabel={true}
        />
      </Box>
    </>
  }
}

export default function InformationLeadBySeq({ info, bayDesignReq }) {
  // console.log(info.responseCode);
  // console.log(info.message);

  if (info.responseCode === "FAIL")
    return (
      <>
        <Paper
          style={{ marginBottom: "3%", marginLeft: "3%", marginRight: "3%" }}
        >
          <Toolbar style={{ color: "#130f40" }}>
            <Typography
              variant="h6"
              component="div"
              style={{ fontStyle: "italic" }}
            >
              Information
            </Typography>
          </Toolbar>
          <Divider style={{ backgroundColor: "darkBlue" }} />
          <Typography variant="h6" style={{ color: "red" }}>
            {info.message}
          </Typography>
        </Paper>
      </>
    );

  return (
    <>
      <Paper
        style={{ marginBottom: "3%", marginLeft: "3%", marginRight: "3%" }}
      >
        <Toolbar style={{ color: "#130f40" }}>
          <Typography
            variant="h6"
            component="div"
            style={{ fontStyle: "italic" }}
          >
            Information Lead
          </Typography>
        </Toolbar>
        <Divider style={{ backgroundColor: "darkBlue" }} />

        <Grid container direction="row" >
          <Box p={.25} style={{ marginRight: "7em" }}>
            <RoutingsOQERow
              key={"Lead Trade"}
              label={"Lead Trade"}
              labelData={info.leadTrade}
            />
            <RoutingsOQERow
              key={"Work Order"}
              label={"Work Order"}
              labelData={info.order}
            />
            <RoutingsOQERow
              key={"Parent Part"}
              label={"Parent Part"}
              labelData={info.parentPart}
            />
            <RoutingsOQERow
              key={"System Type"}
              label={"System Type"}
              labelData={info.systemType}
            />
            <RoutingsOQERow label="ER 1/LIA 1/DET DWG" labelData={info.er1 ? info.er1 : info.drawing} />
            <RoutingsOQERow
              key={"NQC/NON"}
              label={"NQC/NON"}
              labelData={info.nqcnon}
            // true
            />
            <RoutingsOQERow
              key={"NUC T"}
              label={"NUC T"}
              labelData={info.systemType}
            />
            <RoutingsOQERow key={"FR-1"} label={"FR-1"} labelData={info.fr1} />
            <RoutingsOQERow key={"FR-2"} label={"FR-2"} labelData={info.fr2} />
            <RoutingsOQERow label="WAD-1" labelData={info.wad1} />
            <RoutingsOQERow label="WAD-2" labelData={info.wad2} />
            <RoutingsOQERow key={"LOC"} label={"LOC"} labelData={info.loc} />
          </Box>
          <Box p={.25} style={{ marginRight: "7em" }}>
            <RoutingsOQERow
              key={"Part 1"}
              label={"Part 1"}
              labelData={info.part1}
            />
            <RoutingsOQERow
              key={"Part 2"}
              label={"Part 2"}
              labelData={info.part2}
            />
            <RoutingsOQERow
              key={"Part 3"}
              label={"Part 3"}
              labelData={info.part3}
            />
            <RoutingsOQERow
              key={"Secondary ID"}
              label={"Secondary ID"}
              labelData={info.secondaryId}
            />
            <RoutingsOQERow
              key={"Secondary ID Ext."}
              label={"Secondary ID Ext."}
              labelData={info.secondaryIdExt}
            />
            <RoutingsOQERow key={"IC1"} label={"IC1"} labelData={info.ic1} />
            <RoutingsOQERow key={"IC2"} label={"IC2"} labelData={info.ic2} />
            <RoutingsOQERow label="ER 1/LIA 1/DET DWG" labelData={info.er1 ? info.er1 : info.drawing} />
            <RoutingsOQERow label="ER/LIA 2" labelData={info.er2} />
            <RoutingsOQERow label="ER/LIA 3" labelData={info.er3} />
            <RoutingsOQERow label="ER/LIA 4" labelData={info.er4} />
            <RoutingsOQERow label="Level" labelData={info.level} />


          </Box>
          <Box p={.25} style={{ marginRight: "7em" }}>
            <RoutingsOQERow label="Next Job" labelData={info.nextJob} />
            <RoutingsOQERow label="SWSS Status" labelData={info.swssStatus} />
            <RoutingsOQERow label="SAT Date" labelData={info.satDate} />
            <RoutingsOQERow label="ERS Status" labelData={info.openStatus} />
          </Box>

          <LeadSectionColumn1 bayDesignReq={bayDesignReq} />
          <LeadSectionColumn2 bayDesignReq={bayDesignReq} />
        </Grid>
        <RoutingsOQERow
          key={"ADDITIONAL REQUIREMENTS"}
          label={"ADDITIONAL REQUIREMENTS"}
          labelData={info.additionalReq}
        // true
        />
      </Paper>
    </>
  );
}
