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

const InformationLead = ({ infoPlusCPJ }) => {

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
                  label="PARENT PART"
                  labelData={infoPlusCPJ.parentPart}
                />
                <CustomLabelRowPoly
                  label="SYSTEM TYPE"
                  labelData={infoPlusCPJ.systemType}
                />
                <CustomLabelRowPoly
                  label="ER 1/LIA 1/DET DWG"
                  labelData={infoPlusCPJ.er1 ? infoPlusCPJ.er1 : infoPlusCPJ.drawing}
                />
                <CustomLabelRowPoly
                  label="NQC/NON"
                  labelData={infoPlusCPJ.nqcnon}
                />
                <CustomLabelRowPoly
                  label="NUC T"
                  labelData={infoPlusCPJ.systemType}
                />
                <CustomLabelRowPoly
                  label="FR-1"
                  labelData={infoPlusCPJ.fr1}
                />
                <CustomLabelRowPoly
                  label="FR-2"
                  labelData={infoPlusCPJ.fr2}
                />
                <CustomLabelRowPoly
                  label="WAD-1"
                  labelData={infoPlusCPJ.wad1}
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
              </Box>
              <Box p={.25}>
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
                  label="REMARKS"
                  labelData="???"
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
              </Box>
              <Box p={.25}>
                <CustomLabelRowPoly
                  label="NEXT JOB"
                  labelData={infoPlusCPJ.nextJob}
                />
                <CustomLabelRowPoly
                  label="SWSS STATUS"
                  labelData={infoPlusCPJ.swssStatus}
                />
                <CustomLabelRowPoly
                  label="ERS STATUS"
                  labelData={infoPlusCPJ.openStatus}
                />
                <CustomLabelRowPoly
                  label="SAT DATE"
                  labelData={infoPlusCPJ.satDate}
                />
              </Box>

            </Grid>
            <CustomLabelRowPoly
              label="ADDITIONAL REQUIREMENTS"
              labelData={infoPlusCPJ.additionalReq}
            />
          </Box>
        </ExpansionPanel>
      </>
    );
  } else {
    return null;
  }
};

export default InformationLead;
