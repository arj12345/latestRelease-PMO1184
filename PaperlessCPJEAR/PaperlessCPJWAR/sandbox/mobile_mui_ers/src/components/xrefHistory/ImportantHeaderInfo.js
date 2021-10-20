import { Grid, Paper, Toolbar, Typography, Divider } from "@material-ui/core/";
import React from "react";
import RoutingsOQERow from "../routings/RoutingsOQERow";
import {P2} from "../../Constants";

export default function ImportantHeaderInfo({
  processType,
  userInfo,
  xref,
  sequence,
  joint,
  hull,
  drawing,
  drawingRev,
  info
}) {
  const today = new Date();
  const options = { timeZoneName: 'short', hour12: false };
  const dateCreated = today.toDateString();
  const timeCreated = today.toLocaleTimeString('en-US', options);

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
            Printed {dateCreated} {timeCreated} by {userInfo.surname} ({userInfo.badge})
          </Typography>
        </Toolbar>
        <Divider style={{ backgroundColor: "darkBlue" }} />
        <Grid container spacing={3}>
          <Grid item xs={1.5}>
            <RoutingsOQERow key={"XREF"} label={"XREF"} labelData={xref} />
          </Grid>
          <Grid item xs={1.5}>
            <RoutingsOQERow
              key={"SEQUENCE"}
              label={"SEQUENCE"}
              labelData={sequence}
            />
          </Grid>
          <Grid item xs={1.5}>
            <RoutingsOQERow key={"JOINT"} label={"JOINT"} labelData={joint} />
          </Grid>
          <Grid item xs={1.5}>
            <RoutingsOQERow key={"HULL"} label={"HULL"} labelData={hull} />
          </Grid>
          <Grid item xs={1.5}>
            <RoutingsOQERow
              key={"DRAWING/REV"}
              label={"DRAWING/REV"}
              labelData={`${drawing}/${drawingRev}`}
            />
          </Grid>
          <Grid item xs={1.5}>
            <RoutingsOQERow key={"STATUS"} label={"STATUS"} labelData={info ? info.openStatus : ""} />
          </Grid>
          {processType === P2 ?
            (<Grid item xs={1.5}>
              <RoutingsOQERow key={"CPJ STATUS"} label={"CPJ STATUS"} labelData={info ? info.cpjStatus : ""} />
            </Grid>)
            : null}
          <Grid item xs={1.5}>
            <RoutingsOQERow key={"NEXTJOB"} label={"NEXTJOB"} labelData={info ? info.nextJob : ""} />
          </Grid>
        </Grid>
        <Divider style={{ backgroundColor: "darkBlue" }} />
      </Paper>
    </>
  );
}