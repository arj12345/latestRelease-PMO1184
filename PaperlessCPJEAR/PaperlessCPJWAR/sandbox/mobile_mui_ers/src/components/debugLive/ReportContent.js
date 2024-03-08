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


const ReportContent = props => {
  // const { Info, ebGatherAllData } = props;

  // if (props.Info) {
  return (
    <>
      <Accordion defaultExpanded style={{ marginTop: "10px" }}>
        <AccordionSummary expandIcon={
          <Tooltip title="Hide/Show" placement="bottom">
            <ExpandMoreIcon />
          </Tooltip>
        }>
          <InfoOutlined style={{ marginRight: "10px" }} />
          <Typography variant="h6">Information</Typography>
        </AccordionSummary>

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
        </Grid>
      </Accordion>
    </>
  );
};

export default ReportContent;
