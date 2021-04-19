import Box from "@material-ui/core/Box";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import InfoOutlined from "@material-ui/icons/InfoOutlined";
import React from "react";
import CustomLabelDataRow from "../customShared/CustomLabelDataRow";

const InformationCPJ = ({ infoPlusCPJ }) => {

  if (infoPlusCPJ) {
    return (
      <>
        <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
          <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
            <InfoOutlined style={{ marginRight: "10px" }} />
            <Typography variant="h6">Information</Typography>
          </ExpansionPanelSummary>

          <Grid container direction="row">
            <Box p={1}>
              <CustomLabelDataRow label="Lead Trade" labelData={infoPlusCPJ.leadTrade} />
              <CustomLabelDataRow label="Order" labelData={infoPlusCPJ.order} />
              <CustomLabelDataRow label="Parent Part" labelData={infoPlusCPJ.parentPart} />
              <CustomLabelDataRow label="System Type" labelData={infoPlusCPJ.systemType} />
              <CustomLabelDataRow label="Quantity" labelData={infoPlusCPJ.quantity} />
              <CustomLabelDataRow label="Joint Design" labelData={infoPlusCPJ.jointDesignation} />
              <CustomLabelDataRow label="Weld Spec" labelData={infoPlusCPJ.weldSpec} />
              <CustomLabelDataRow label="Secondary ID" labelData={infoPlusCPJ.secondaryId} />
              <CustomLabelDataRow label="Sec ID Ext" labelData={infoPlusCPJ.secondaryIdExt} />
              <CustomLabelDataRow label="NCC/NON" labelData={infoPlusCPJ.nqcnon} />
              <CustomLabelDataRow label="Subsafe" labelData={infoPlusCPJ.subSafe} />
              <CustomLabelDataRow label="DSS-SOC" labelData={infoPlusCPJ.dsssoc} />
            </Box>
            <Box p={1}>
              <CustomLabelDataRow label="Part 1" labelData={infoPlusCPJ.part1} />
              <CustomLabelDataRow label="Part 2" labelData={infoPlusCPJ.part2} />
              <CustomLabelDataRow label="Part 3" labelData={infoPlusCPJ.part3} />
              <CustomLabelDataRow label="IC1" labelData={infoPlusCPJ.ic1} />
              <CustomLabelDataRow label="IC2" labelData={infoPlusCPJ.ic2} />
              <CustomLabelDataRow label="ER 1/LIA 1/DET DWG" labelData={infoPlusCPJ.er1 ? infoPlusCPJ.er1 : infoPlusCPJ.drawing} />
              <CustomLabelDataRow
                label="ER/LIA 2"
                labelData={infoPlusCPJ.er2}
              />
              <CustomLabelDataRow
                label="ER/LIA 3"
                labelData={infoPlusCPJ.er3}
              />
              <CustomLabelDataRow
                label="ER/LIA 4"
                labelData={infoPlusCPJ.er4}
              />
              <CustomLabelDataRow
                label="FR-1"
                labelData={infoPlusCPJ.fr1}
              />
              <CustomLabelDataRow
                label="FR-2"
                labelData={infoPlusCPJ.fr2}
              />
              <CustomLabelDataRow
                label="LOC"
                labelData={infoPlusCPJ.loc}
              />
            </Box>
            <Box p={1}>
              <CustomLabelDataRow
                label="Sheet"
                labelData={infoPlusCPJ.sheet}
              />
              <CustomLabelDataRow
                label="Zone"
                labelData={infoPlusCPJ.zone}
              />
              <CustomLabelDataRow
                label="Fillet 1"
                labelData={infoPlusCPJ.fillet}
              />
              <CustomLabelDataRow
                label="Fillet 2"
                labelData={infoPlusCPJ.fillet2}
              />
              <CustomLabelDataRow
                label="Grind Flush"
                labelData={infoPlusCPJ.grindFlush}
              />
              <CustomLabelDataRow
                label="VT Root"
                labelData={infoPlusCPJ.vtroot}
              />
              <CustomLabelDataRow
                label="VT Final"
                labelData={infoPlusCPJ.vtfinal}
              />
              <CustomLabelDataRow
                label="MT Root"
                labelData={infoPlusCPJ.mtroot}
              />
              <CustomLabelDataRow
                label="MT Final"
                labelData={infoPlusCPJ.mtfinal}
              />
              <CustomLabelDataRow
                label="MT Delay"
                labelData={infoPlusCPJ.mtdelay}
              />
              <CustomLabelDataRow
                label="5X"
                labelData={infoPlusCPJ.fiveXroot}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="5X Final"
                labelData={infoPlusCPJ.fiveXfinal}
              //hideIfEmpty="true"
              />
            </Box>
            <Box p={1}>
              <CustomLabelDataRow
                label="PT Root"
                labelData={infoPlusCPJ.ptroot}
              />
              <CustomLabelDataRow
                label="PT Final"
                labelData={infoPlusCPJ.ptfinal}
              />
              <CustomLabelDataRow
                label="UT"
                labelData={infoPlusCPJ.ut}
              />
              <CustomLabelDataRow
                label="RT"
                labelData={infoPlusCPJ.rt}
              />
              <CustomLabelDataRow
                label="JSI Remarks 1"
                labelData={infoPlusCPJ.jsiRemarks1}
              />
              <CustomLabelDataRow
                label="JSI Remarks 2"
                labelData={infoPlusCPJ.jsiRemarks2}
              />
              <CustomLabelDataRow
                label="JSI Remarks 3"
                labelData={infoPlusCPJ.jsiRemarks3}
              />
              <CustomLabelDataRow
                label="Additional Requirements"
                labelData={infoPlusCPJ.additionalReq}
              />
              <CustomLabelDataRow
                label="Intermediate"
                labelData={infoPlusCPJ.intermediate}
              />
              {/* <CustomLabelDataRow
                label="Joint Rev"
                labelData={infoPlusCPJ.rev}
              /> */}
              <CustomLabelDataRow
                label="Joint MIC Level"
                labelData={infoPlusCPJ.jointMicLevel}
              />
              <CustomLabelDataRow
                label="Joint Type"
                labelData={infoPlusCPJ.jointType}
              />
              <CustomLabelDataRow
                label="Level"
                labelData={infoPlusCPJ.level}
              />
            </Box>
            <Box p={1}>
              <CustomLabelDataRow
                label="Material Type 1"
                labelData={infoPlusCPJ.matlType1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="UF Material Type 1"
                labelData={infoPlusCPJ.ufMatlType1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Material Level 1"
                labelData={infoPlusCPJ.matlLevel1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Material Type 2"
                labelData={infoPlusCPJ.matlType2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="UF Material Type 2"
                labelData={infoPlusCPJ.ufMatlType2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Material Level 2"
                labelData={infoPlusCPJ.matlLevel2}
              />
              <CustomLabelDataRow
                label="NQCNON"
                labelData={infoPlusCPJ.nqcnon}
              />
              <CustomLabelDataRow
                label="Quantity"
                labelData={infoPlusCPJ.quantity}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="RT Deg"
                labelData={infoPlusCPJ.rtdeg}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="SAT"
                labelData={infoPlusCPJ.swssStatus}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="SAT Date"
                labelData={infoPlusCPJ.satDate}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Thickness 1/ Pipe Size"
                labelData={infoPlusCPJ.thickness1}
              //hideIfEmpty="true"
              />
            </Box>
            <Box p={1}>
              <CustomLabelDataRow
                label="Thickness 2/ Wall Dmt"
                labelData={infoPlusCPJ.thickness2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 1"
                labelData={infoPlusCPJ.textAttr1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 2"
                labelData={infoPlusCPJ.textAttr2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 3"
                labelData={infoPlusCPJ.textAttr3}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 4"
                labelData={infoPlusCPJ.textAttr4}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="CPJ Status"
                labelData={infoPlusCPJ.cpjStatus}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Status"
                labelData={infoPlusCPJ.openStatus}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Next Job"
                labelData={infoPlusCPJ.nextJob}
              //hideIfEmpty="true"
              />
            </Box>

          </Grid>
        </ExpansionPanel>
      </>
    );
  } else {
    return null;
  }
};

export default InformationCPJ;
