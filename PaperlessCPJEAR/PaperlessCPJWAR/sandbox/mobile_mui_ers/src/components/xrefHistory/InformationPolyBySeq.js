import { Grid, Paper, Toolbar, Typography, Divider, Box, Container } from "@material-ui/core/";
import React from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";

const PolySection = ({ bayDesignReq, stopLightStatus }) => {

  (stopLightStatus === "NA") && (stopLightStatus = "--"); //If poly stop light status has not been set yet service returns "NA".  Convert to "--" to match agreed pattern for displaying NA

  //If no poly bay design req data found from DXC service and tagged as failed then display red error in information section.
  if (!bayDesignReq.polyInstallReq && bayDesignReq.includes("ERROR:")) {
    return <Typography style={{ color: "red" }}>{bayDesignReq}</Typography>
  } else {
    return <>
      <Box p={.25}>
        <RoutingsOQERow
          label="DESIGN SPACE T1"
          labelData={bayDesignReq.polyInstallReq.designSpace1}
        />
        <RoutingsOQERow
          label="MINIMUM NEUTRON SHLD THK T1"
          labelData={bayDesignReq.polyInstallReq.minNeutronShieldThickness1}
        />
        <RoutingsOQERow
          label="NO. OF SPACER WASHER LAYERS T1"
          labelData={bayDesignReq.polyInstallReq.washerLayers1}
        />
        <RoutingsOQERow
          label="DESIGN SPACE T2"
          labelData={bayDesignReq.polyInstallReq.designSpace2}
        />
        <RoutingsOQERow
          label="MINIMUM NEUTRON SHLD THK T2"
          labelData={bayDesignReq.polyInstallReq.minNeutronShieldThickness2}
        />
        <RoutingsOQERow
          label="NO. OF SPACER WASHER LAYERS T2"
          labelData={bayDesignReq.polyInstallReq.washerLayers2}
        />
        <RoutingsOQERow
          label="DESIGN SPACE T3"
          labelData={bayDesignReq.polyInstallReq.designSpace3}
        />
        <RoutingsOQERow
          label="MINIMUM NEUTRON SHLD THK T3"
          labelData={bayDesignReq.polyInstallReq.minNeutronShieldThickness3}
        />
        <RoutingsOQERow
          label="NO. OF SPACER WASHER LAYERS T3"
          labelData={bayDesignReq.polyInstallReq.washerLayers3}
        />
        <RoutingsOQERow
          label="REMARKS"
          labelData={bayDesignReq.polyInstallReq.remarks}
        />
        <RoutingsOQERow
          label="INSTALLATION METHOD"
          labelData={bayDesignReq.polyInstallReq.installMethod}
        />
        <RoutingsOQERow
          label="PPC"
          labelData={bayDesignReq.polyInstallReq.ppcCode}
        />
        <RoutingsOQERow
          label="POLY STOP LIGHT STATUS"
          labelData={stopLightStatus}
        />
      </Box>

    </>
  }

}

export default function InformationPolyBySeq({ info, bayDesignReq }) {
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
            Information
          </Typography>
        </Toolbar>
        <Divider style={{ backgroundColor: "darkBlue" }} />

        <Grid container direction="row" >
          <Box p={.25} style={{marginRight: "7em"}}>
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
          <Box p={.25} style={{marginRight: "7em"}}>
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
          <Box p={.25} style={{marginRight: "7em"}}>
            <RoutingsOQERow label="Next Job" labelData={info.nextJob} />
            <RoutingsOQERow label="SWSS Status" labelData={info.swssStatus} />
            <RoutingsOQERow label="SAT Date" labelData={info.satDate} />
            <RoutingsOQERow label="ERS Status" labelData={info.openStatus} />
          </Box>

          <PolySection bayDesignReq={bayDesignReq} stopLightStatus="RED" />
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
