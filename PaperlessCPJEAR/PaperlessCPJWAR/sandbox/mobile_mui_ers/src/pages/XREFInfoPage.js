import React, { Component } from "react";
import SimpleErrorPage from "./SimpleErrorPage";
import CustomLabelDataRow from "../components/CustomLabelDataRow";
import TitleBar from "../components/TitleBar";
import Typography from "@material-ui/core/Typography";
import Grid from "@material-ui/core/Grid";
import Box from "@material-ui/core/Box";

export default class XREFInfoPage extends Component {
  displayPage = data => {
    const {
      responseCode,
      workOrder,
      xref,
      sequence,
      jointNumber,
      nextJob,
      drawingRev,
      hull,
      weldSpec,
      part1,
      part2,
      part3,
      drawing,
      leadTrade,
      parentPart,
      systemType,
      quantity,
      jointDesignation,
      nqcnon,
      subSafe,
      dsssoc,
      ic1,
      ic2,
      er1,
      er2,
      er3,
      er4,
      fr1,
      fr2,
      loc,
      sheet,
      zone,
      fillet1,
      fillet2,
      grindFlush,
      secondaryId,
      secIdPadExt,
      vtroot,
      vtfinal,
      mtroot,
      mtfinal,
      mtdelay,
      fiveXroot,
      fiveXfinal,
      ptroot,
      ptfinal,
      ut,
      rt,
      jsiRemarks1,
      jsiRemarks2,
      jsiRemarks3,
      additionalReq,
    } = data;

    const pageDisplay = [];

    let message = "Web Service Call Passed.";

    if (responseCode === "Unknown") {
      //Currently don't do anything
    } else if (responseCode === 200) {
      return (
        <div>
          {/* {message} */}
          {/* XREF/SEQUENCE: {xref} / {sequence} */}
          <TitleBar title="Info" />

          <Grid container direction="row">
            <Box p={1}>
              <CustomLabelDataRow label="Lead Trade" labelData={leadTrade} />
              <CustomLabelDataRow label="Order" labelData={workOrder} />
              <CustomLabelDataRow label="Parent Part" labelData={parentPart} />
              <CustomLabelDataRow label="System Type" labelData={systemType} />
              <CustomLabelDataRow label="Quantity" labelData={quantity} />
              <CustomLabelDataRow label="Joint Design" labelData={jointDesignation} />
              <CustomLabelDataRow label="Weld Spec" labelData={weldSpec} />
              <CustomLabelDataRow label="Secondary ID" labelData={secondaryId} hideIfEmpty="true"/>
              <CustomLabelDataRow label="Sec ID Pad Ext" labelData={secIdPadExt} hideIfEmpty="true"/>
              <CustomLabelDataRow label="NCC/NON" labelData={nqcnon} />
              <CustomLabelDataRow label="Subsafe" labelData={subSafe} />
              <CustomLabelDataRow label="DSS-SOC" labelData={dsssoc} />
              <CustomLabelDataRow label="Part 1" labelData={part1} />
              <CustomLabelDataRow label="Part 2" labelData={part2} />
              <CustomLabelDataRow label="Part 3" labelData={part3} hideIfEmpty="true"/>
              <CustomLabelDataRow label="IC1" labelData={ic1} />
              <CustomLabelDataRow label="IC2" labelData={ic2} hideIfEmpty="true"/>
              <CustomLabelDataRow label="ER 1" labelData={er1} />
              <CustomLabelDataRow label="ER 2" labelData={er2} hideIfEmpty="true"/>
              <CustomLabelDataRow label="ER 3" labelData={er3} hideIfEmpty="true"/>
              <CustomLabelDataRow label="ER 4" labelData={er4} hideIfEmpty="true"/>
            </Box>
            <Box p={1}>
              <CustomLabelDataRow label="FR-1" labelData={fr1} hideIfEmpty="true"/>
              <CustomLabelDataRow label="FR-2" labelData={fr2} hideIfEmpty="true"/>
              <CustomLabelDataRow label="LOC" labelData={loc} hideIfEmpty="true"/>
              <CustomLabelDataRow label="Sheet" labelData={sheet} hideIfEmpty="true"/>
              <CustomLabelDataRow label="Zone" labelData={zone} hideIfEmpty="true"/>
              <CustomLabelDataRow label="Fillet 1" labelData={fillet1} hideIfEmpty="true"/>
              <CustomLabelDataRow label="Fillet 2" labelData={fillet2} hideIfEmpty="true"/>
              <CustomLabelDataRow label="Grind Flush" labelData={grindFlush} hideIfEmpty="true"/>
              <CustomLabelDataRow label="VT Root" labelData={vtroot} hideIfEmpty="true"/>
              <CustomLabelDataRow label="VT Final" labelData={vtfinal} hideIfEmpty="true"/>
              <CustomLabelDataRow label="MT Root" labelData={mtroot} hideIfEmpty="true"/>
              <CustomLabelDataRow label="MT Final" labelData={mtfinal} hideIfEmpty="true"/>
              <CustomLabelDataRow label="MT Delay" labelData={mtdelay} hideIfEmpty="true"/>
              <CustomLabelDataRow label="5X" labelData={fiveXroot} hideIfEmpty="true"/>
              <CustomLabelDataRow label="5X Final" labelData={fiveXfinal} hideIfEmpty="true"/>
              <CustomLabelDataRow label="PT Root" labelData={ptroot} hideIfEmpty="true"/>
              <CustomLabelDataRow label="PT Final" labelData={ptfinal} hideIfEmpty="true"/>
              <CustomLabelDataRow label="UT" labelData={ut} hideIfEmpty="true"/>
              <CustomLabelDataRow label="RT" labelData={rt} hideIfEmpty="true"/>
              <CustomLabelDataRow label="JSI Remarks 1" labelData={jsiRemarks1} hideIfEmpty="true"/>
              <CustomLabelDataRow label="JSI Remarks 2" labelData={jsiRemarks2} hideIfEmpty="true"/>
              <CustomLabelDataRow label="JSI Remarks 3" labelData={jsiRemarks3} hideIfEmpty="true"/>
              <CustomLabelDataRow label="Additional Requirements" labelData={additionalReq} hideIfEmpty="true"/>
            </Box>
          </Grid>

          <TitleBar title="Sign" />
          <br/>
          <TitleBar title="Routings" />
          <br/>
          <TitleBar title="Comments" />
          <br/>
          <TitleBar title="Weld Procs" />
          <br/>
          <TitleBar title="Mech-JSI" />
          <br/>


          {/* <CustomInfoLabel label="XREF/SEQUENCE" labelData={xref} /> */}
          {/* <CustomInfoLabel label="Hull" labelData={hull} /> */}
          {/* <CustomInfoLabel label="Joint Number" labelData={jointNumber} /> */}
          {/* <CustomInfoLabel label="Next Job" labelData={nextJob} /> */}
          {/* <CustomInfoLabel label="Drawing/Rev" labelData={drawing} /> */}

          {/* Drawing/Rev: {drawing} / {drawingRev} */}
        </div>
      );
    } else {
      message = "Web Service Call Failed.";
      console.log(message);
      // return <ErrorMessage responseCode={responseCode}/>
      return <SimpleErrorPage responseCode={responseCode} />;
    }
  };

  render() {
    const { propsData } = this.props;

    return <div>{this.displayPage(propsData)}</div>;
  }
}
