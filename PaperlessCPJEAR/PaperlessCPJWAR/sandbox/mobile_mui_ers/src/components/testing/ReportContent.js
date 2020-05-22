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

const ReportContent = props => {
  // const { Info, ebGatherAllData } = props;

  // if (props.Info) {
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
                label="FR-1"
                labelData="A"
                hideIfEmpty="true"
              />
            
              <CustomLabelDataRow
                label="JSI Remarks 3"
                labelData="B"
                hideIfEmpty="true"
              />
              <CustomLabelDataRow
                label="Additional Requirements"
                labelData="C"
                hideIfEmpty="true"
              />
            </Box>
            {/* <Box p={1}>
              <EBServiceAllDataInfoSection ebGatherAllData={ebGatherAllData}/>
            </Box> */}
          </Grid>
        </ExpansionPanel>
      </>
    );
};

export default ReportContent;
