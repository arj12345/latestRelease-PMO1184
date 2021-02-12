import { Grid, Paper, Toolbar, Typography, Divider } from "@material-ui/core/";
import React from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";

export default function InformationBySeq({ info }) {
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
        <Grid container spacing={1}>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Lead Trade"}
              label={"Lead Trade"}
              labelData={info.leadTrade}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Work Order"}
              label={"Work Order"}
              labelData={info.order}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Parent Part"}
              label={"Parent Part"}
              labelData={info.parentPart}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"System Type"}
              label={"System Type"}
              labelData={info.systemType}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Quantity"}
              label={"Quantity"}
              labelData={info.quantity}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Joint Design"}
              label={"Joint Design"}
              labelData={info.jointDesignation}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Weld Spec"}
              label={"Weld Spec"}
              labelData={info.weldSpec}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Secondary ID"}
              label={"Secondary ID"}
              labelData={info.secondaryId}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Secondary ID Ext."}
              label={"Secondary ID Ext."}
              labelData={info.secondaryIdExt}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"NCC/NON"}
              label={"NCC/NON"}
              labelData={info.nqcnon}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Subsafe"}
              label={"Subsafe"}
              labelData={info.subSafe}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"DSS-SOC"}
              label={"DSS-SOC"}
              labelData={info.dsssoc}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Part 1"}
              label={"Part 1"}
              labelData={info.part1}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Part 2"}
              label={"Part 2"}
              labelData={info.part2}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"Part 3"}
              label={"Part 3"}
              labelData={info.part3}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow key={"IC1"} label={"IC1"} labelData={info.ic1} />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"IC2"}
              label={"IC2"}
              labelData={info.ic2}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow key={"ER 1"} label={"ER 1"} labelData={info.er1} />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"ER 2"}
              label={"ER 2"}
              labelData={info.er2}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"ER 3"}
              label={"ER 3"}
              labelData={info.er3}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"ER4"}
              label={"ER4"}
              labelData={info.er4}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow key={"FR-1"} label={"FR-1"} labelData={info.fr1} />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow key={"FR-2"} label={"FR-2"} labelData={info.fr2} />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow key={"LOC"} label={"LOC"} labelData={info.loc} />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"SHEET"}
              label={"SHEET"}
              labelData={info.sheet}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"ZONE"}
              label={"ZONE"}
              labelData={info.zone}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"FILLET 1"}
              label={"FILLET 1"}
              labelData={info.fillet1}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"FILLET 2"}
              label={"FILLET 2"}
              labelData={info.fillet2}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"GRIND FLUSH"}
              label={"GRIND FLUSH"}
              labelData={info.grindFlush}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"VT ROOT"}
              label={"VT ROOT"}
              labelData={info.vtroot}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"VT FINAL"}
              label={"VT FINAL"}
              labelData={info.vtfinal}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"MT ROOT"}
              label={"MT ROOT"}
              labelData={info.mtroot}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"MTFINAL"}
              label={"MTFINAL"}
              labelData={info.mtfinal}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"MT DELAY"}
              label={"MT DELAY"}
              labelData={info.mtdelay}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"5X ROOT"}
              label={"5X ROOT"}
              labelData={info.fiveXroot}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"5X FINAL"}
              label={"5X FINAL"}
              labelData={info.fiveXfinal}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"PT ROOT"}
              label={"PT ROOT"}
              labelData={info.ptroot}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"PT FINAL"}
              label={"PT FINAL"}
              labelData={info.ptfinal}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow key={"UT"} label={"UT"} labelData={info.ut} true />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow key={"RT"} label={"RT"} labelData={info.rt} true />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"JSI REMARKS 1"}
              label={"JSI REMARKS 1"}
              labelData={info.jsiRemarks1}
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"JSI REMARKS 2"}
              label={"JSI REMARKS 2"}
              labelData={info.jsiRemarks2}
              true
            />
          </Grid>
          <Grid item xs={2}>
            <RoutingsOQERow
              key={"JSI REMARKS 3"}
              label={"JSI REMARKS 3"}
              labelData={info.jsiRemarks3}
              true
            />
          </Grid>
          <Grid item xs={12}>
            <RoutingsOQERow
              key={"ADDITIONAL REQUIREMENTS"}
              label={"ADDITIONAL REQUIREMENTS"}
              labelData={info.additionalReq}
              true
            />
          </Grid>
        </Grid>
      </Paper>
    </>
  );
}
