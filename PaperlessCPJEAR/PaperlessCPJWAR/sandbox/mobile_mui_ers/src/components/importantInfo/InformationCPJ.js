import Box from "@material-ui/core/Box";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import InfoOutlined from "@material-ui/icons/InfoOutlined";
import React from "react";
import CustomLabelDataRow from "../customShared/CustomLabelDataRow";
import Tooltip from "@material-ui/core/Tooltip";

const InformationCPJ = ({ InfoExtra }) => {

  if (InfoExtra) {
    return (
      <>
        <Box p={1.5}>
          <Grid container direction="row" >
            <Box p={.25}>
              <CustomLabelDataRow
                label="Lead Trade"
                labelData={InfoExtra.leadTrade}
              />
              <CustomLabelDataRow
                label="Order"
                labelData={InfoExtra.order}
              />
              <CustomLabelDataRow
                label="Parent Part"
                labelData={InfoExtra.parentPart}
              />
              <CustomLabelDataRow
                label="Quantity"
                labelData={InfoExtra.quantity}
              />
              <CustomLabelDataRow
                label="Weld Spec"
                labelData={InfoExtra.weldSpec}
              />
              <CustomLabelDataRow
                label="NQC/NON"
                labelData={InfoExtra.nqcnon}
              />
              <CustomLabelDataRow
                label="Joint Design"
                labelData={InfoExtra.jointDesignation}
              />
              <CustomLabelDataRow
                label="Joint Type"
                labelData={InfoExtra.jointType}
              />
              <CustomLabelDataRow
                label="Joint Rev"
                labelData={InfoExtra.jointRev}
              />
              <CustomLabelDataRow
                label="IC1"
                labelData={InfoExtra.ic1}
              />
              <CustomLabelDataRow
                label="IC2"
                labelData={InfoExtra.ic2}
              />
              <CustomLabelDataRow
                label="Subsafe"
                labelData={InfoExtra.subSafe}
              />
              <CustomLabelDataRow
                label="DSS-SOC"
                labelData={InfoExtra.dsssoc}
              />
            </Box>
            <Box p={.25}>
              <CustomLabelDataRow
                label="Part 1"
                labelData={InfoExtra.part1}
              />
              <CustomLabelDataRow
                label="Thickness 1/ Pipe Size"
                labelData={InfoExtra.thickness1}
              />
              <CustomLabelDataRow
                label="Material Type 1"
                labelData={InfoExtra.matlType1}
              />
              <CustomLabelDataRow
                label="UF Material Type 1"
                labelData={InfoExtra.ufMatlType1}
              />
              <CustomLabelDataRow
                label="Material Level 1"
                labelData={InfoExtra.matlLevel1}
              />
              <CustomLabelDataRow
                label="Joint MIC Level"
                labelData={InfoExtra.jointMicLevel}
              />
              <CustomLabelDataRow
                label="Secondary ID"
                labelData={InfoExtra.secondaryId}
              />
              <CustomLabelDataRow
                label="Sec ID Ext"
                labelData={InfoExtra.secondaryIdExt}
              />
              <CustomLabelDataRow
                label="SWSS Status"
                labelData={InfoExtra.swssStatus}
              />
              <CustomLabelDataRow
                label="ERS Status"
                labelData={InfoExtra.openStatus}
              />
              <CustomLabelDataRow
                label="CPJ Status"
                labelData={InfoExtra.cpjStatus}
              />
              <CustomLabelDataRow
                label="Next Job"
                labelData={InfoExtra.nextJob}
              />
              <CustomLabelDataRow
                label="SAT Date"
                labelData={InfoExtra.satDate}
              />
            </Box>
            <Box p={.25}>
              <CustomLabelDataRow
                label="Part 2"
                labelData={InfoExtra.part2}
              />
              <CustomLabelDataRow
                label="Thickness 2/ Wall Dmt"
                labelData={InfoExtra.thickness2}
              />
              <CustomLabelDataRow
                label="Material Type 2"
                labelData={InfoExtra.matlType2}
              />
              <CustomLabelDataRow
                label="UF Material Type 2"
                labelData={InfoExtra.ufMatlType2}
              />
              <CustomLabelDataRow
                label="Material Level 2"
                labelData={InfoExtra.matlLevel2}
              />
              <CustomLabelDataRow
                label="ER 1/LIA 1/DET DWG"
                labelData={InfoExtra.er1 ? InfoExtra.er1 : InfoExtra.drawing}
              />
              <CustomLabelDataRow
                label="ER/LIA 2"
                labelData={InfoExtra.er2}
              />
              <CustomLabelDataRow
                label="ER/LIA 3"
                labelData={InfoExtra.er3}
              />
              <CustomLabelDataRow
                label="ER/LIA 4"
                labelData={InfoExtra.er4}
              />
              <CustomLabelDataRow
                label="FR-1"
                labelData={InfoExtra.fr1}
              />
              <CustomLabelDataRow
                label="FR-2"
                labelData={InfoExtra.fr2}
              />
              <CustomLabelDataRow
                label="LOC"
                labelData={InfoExtra.loc}
              />
              <CustomLabelDataRow
                label="Level"
                labelData={InfoExtra.level}
              />

            </Box>
            <Box p={.25}>
              <CustomLabelDataRow
                label="VT"
                labelData={InfoExtra.vtNdt}
              />
              <CustomLabelDataRow
                label="VT Root"
                labelData={InfoExtra.vtroot}
              />
              <CustomLabelDataRow
                label="VT Final"
                labelData={InfoExtra.vtfinal}
              />
              <CustomLabelDataRow
                label="MT"
                labelData={InfoExtra.mtNdt}
              />
              <CustomLabelDataRow
                label="MT Root"
                labelData={InfoExtra.mtroot}
              />
              <CustomLabelDataRow
                label="MT Final"
                labelData={InfoExtra.mtfinal}
              />
              <CustomLabelDataRow
                label="PT"
                labelData={InfoExtra.ptNdt}
              />
              <CustomLabelDataRow
                label="PT Root"
                labelData={InfoExtra.ptroot}
              />
              <CustomLabelDataRow
                label="PT Final"
                labelData={InfoExtra.ptfinal}
              />
              {/*<CustomLabelDataRow
                label=""//"5X"
                labelData={""}
              />*/}
              <CustomLabelDataRow
                label="5X Root"
                labelData={InfoExtra.fiveXroot}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="5X Final"
                labelData={InfoExtra.fiveXfinal}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Intermediate"
                labelData={InfoExtra.intermediate}
              />

            </Box>
            <Box p={.25}>
              <CustomLabelDataRow
                label="RT"
                labelData={InfoExtra.rtNdt}
              />
              <CustomLabelDataRow
                label="RT Final"
                labelData={InfoExtra.rt}
              />
              <CustomLabelDataRow
                label="RT Deg"
                labelData={InfoExtra.rtdeg}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="UT"
                labelData={InfoExtra.ut}
              />
              <CustomLabelDataRow
                label="JSI Remarks 1"
                labelData={InfoExtra.jsiRemarks1}
              />
              <CustomLabelDataRow
                label="JSI Remarks 2"
                labelData={InfoExtra.jsiRemarks2}
              />
              <CustomLabelDataRow
                label="JSI Remarks 3"
                labelData={InfoExtra.jsiRemarks3}
              />
              <CustomLabelDataRow
                label="Special Attribute 1"
                labelData={InfoExtra.textAttr1}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 2"
                labelData={InfoExtra.textAttr2}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 3"
                labelData={InfoExtra.textAttr3}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Special Attribute 4"
                labelData={InfoExtra.textAttr4}
              //hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Additional Requirements"
                labelData={InfoExtra.additionalReq}
              />
              <CustomLabelDataRow
                label="System Type"
                labelData={InfoExtra.systemType}
              />
            </Box>

          </Grid>
        </Box>
      </>
    );
  } else {
    return null;
  }
};

export default InformationCPJ;
