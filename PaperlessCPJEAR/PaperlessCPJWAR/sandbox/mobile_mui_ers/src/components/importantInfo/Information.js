import Box from "@material-ui/core/Box";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import InfoOutlined from "@material-ui/icons/InfoOutlined";
import React from "react";
import CustomLabelDataRow from "../customShared/CustomLabelDataRow";
import EBServiceAllDataInfoSection from "../testing/EBServiceAllDataInfoSection";

const Information = props => {
  const { Info, ExtraInfo, ebGatherAllData } = props;


  if (props.Info && props.ExtraInfo) {
    return (
      <>
        <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
          <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
            <InfoOutlined style={{ marginRight: "10px" }} />
            <Typography variant="h6">Information</Typography>
          </ExpansionPanelSummary>

          <Grid container direction="row">
            <Box p={1}>
              <CustomLabelDataRow
                label="Lead Trade"
                labelData={Info.leadTrade}
              />
              <CustomLabelDataRow label="Order" labelData={Info.order} />
              <CustomLabelDataRow
                label="Parent Part"
                labelData={Info.parentPart}
              />
              <CustomLabelDataRow
                label="System Type"
                labelData={Info.systemType}
              />
              <CustomLabelDataRow label="Quantity" labelData={Info.quantity} />
              <CustomLabelDataRow
                label="Joint Design"
                labelData={Info.jointDesignation}
              />
              <CustomLabelDataRow label="Weld Spec" labelData={Info.weldSpec} />
              <CustomLabelDataRow
                label="Secondary ID"
                labelData={Info.secondaryId}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Sec ID Ext"
                labelData={Info.secondaryIdExt}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow label="NCC/NON" labelData={Info.nqcnon} />
              <CustomLabelDataRow label="Subsafe" labelData={Info.subSafe} />
              <CustomLabelDataRow label="DSS-SOC" labelData={Info.dsssoc} />
              <CustomLabelDataRow label="Part 1" labelData={Info.part1} />
              <CustomLabelDataRow label="Part 2" labelData={Info.part2} />
              <CustomLabelDataRow
                label="Part 3"
                labelData={Info.part3}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow label="IC1" labelData={Info.ic1} />
              <CustomLabelDataRow
                label="IC2"
                labelData={Info.ic2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow label="ER 1" labelData={Info.er1} />
              <CustomLabelDataRow
                label="ER 2"
                labelData={Info.er2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="ER 3"
                labelData={Info.er3}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="ER 4"
                labelData={Info.er4}
              //hideIfEmpty="true"
              />
            </Box>
            <Box p={1}>
              <CustomLabelDataRow
                label="FR-1"
                labelData={Info.fr1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="FR-2"
                labelData={Info.fr2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="LOC"
                labelData={Info.loc}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Sheet"
                labelData={Info.sheet}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Zone"
                labelData={Info.zone}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Fillet 1"
                labelData={Info.fillet}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Fillet 2"
                labelData={Info.fillet2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Grind Flush"
                labelData={Info.grindFlush}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="VT Root"
                labelData={Info.vtroot}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="VT Final"
                labelData={Info.vtfinal}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="MT Root"
                labelData={Info.mtroot}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="MT Final"
                labelData={Info.mtfinal}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="MT Delay"
                labelData={Info.mtdelay}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="5X"
                labelData={Info.fiveXroot}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="5X Final"
                labelData={Info.fiveXfinal}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="PT Root"
                labelData={Info.ptroot}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="PT Final"
                labelData={Info.ptfinal}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="UT"
                labelData={Info.ut}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="RT"
                labelData={Info.rt}
              //hideIfEmpty="true"
              />
            </Box>
            <Box p={1}>
              <CustomLabelDataRow
                label="JSI Remarks 1"
                labelData={Info.jsiRemarks1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="JSI Remarks 2"
                labelData={Info.jsiRemarks2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="JSI Remarks 3"
                labelData={Info.jsiRemarks3}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Additional Requirements"
                labelData={Info.additionalReq}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="DET DWG LIA 1"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Intermediate"
                labelData={ExtraInfo.intermediate}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Joint Rev"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Joint MIC Level"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Joint Type"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="LIA 1"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="LIA 2"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="LIA 3"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="LIA 4"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Level"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="L/T"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Material Type 1"
                labelData={ExtraInfo.matlType1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Material Level 1"
                labelData={ExtraInfo.matlLevel1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Material Type 2"
                labelData={ExtraInfo.matlType2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Material Level 2"
                labelData={ExtraInfo.matlLevel2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Material Level 2"
                labelData={ExtraInfo.matlLevel2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="NQCNON"
                labelData={Info.nqcnon}
              //hideIfEmpty="true"
              />
            </Box>
            <Box p={1}>
              <CustomLabelDataRow
                label="Order"
                labelData={Info.order}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Quantity"
                labelData={Info.quantity}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="RT Deg"
                labelData={ExtraInfo.rtdeg}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="SAT"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="SAT Date"
                labelData={ExtraInfo.satDate}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Thickness 1/ Pipe Size"
                labelData={ExtraInfo.thickness1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Thickness 2/ Wall Dmt"
                labelData={ExtraInfo.thickness2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 1"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 2"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 3"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 4"
                labelData={""}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="CPJ Status"
                labelData={extraDetails.cpjStatus}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Next Job"
                labelData={""}
              //hideIfEmpty="true"
              />
            </Box>
            <Box p={1}>
              {/* <EBServiceAllDataInfoSection ebGatherAllData={ebGatherAllData}/> */}
            </Box>
          </Grid>
        </ExpansionPanel>
      </>
    );
  } else {
    return null;
  }
};

export default Information;
