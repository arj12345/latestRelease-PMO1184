import Box from "@material-ui/core/Box";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import InfoOutlined from "@material-ui/icons/InfoOutlined";
import React from "react";
import CustomLabelDataRow from "../customShared/CustomLabelDataRow";
import Tooltip from "@material-ui/core/Tooltip";

const Information = ({ Info }) => {

  if (Info) {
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
            <Grid container direction="row">
              <Box p={.25}>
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
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="Sec ID Ext"
                  labelData={Info.secondaryIdExt}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow label="NCC/NON" labelData={Info.nqcnon} />
                <CustomLabelDataRow label="Subsafe" labelData={Info.subSafe} />
                <CustomLabelDataRow label="DSS-SOC" labelData={Info.dsssoc} />
                <CustomLabelDataRow label="Part 1" labelData={Info.part1} />
                <CustomLabelDataRow label="Part 2" labelData={Info.part2} />
                <CustomLabelDataRow
                  label="Part 3"
                  labelData={Info.part3}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow label="IC1" labelData={Info.ic1} />
                <CustomLabelDataRow
                  label="IC2"
                  labelData={Info.ic2}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow label="ER 1" labelData={Info.er1} />
                <CustomLabelDataRow
                  label="ER 2"
                  labelData={Info.er2}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="ER 3"
                  labelData={Info.er3}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="ER 4"
                  labelData={Info.er4}
                  hideIfEmpty="true"
                />
              </Box>
              <Box p={.25}>
                <CustomLabelDataRow
                  label="FR-1"
                  labelData={Info.fr1}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="FR-2"
                  labelData={Info.fr2}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="LOC"
                  labelData={Info.loc}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="Sheet"
                  labelData={Info.sheet}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="Zone"
                  labelData={Info.zone}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="Fillet 1"
                  labelData={Info.fillet}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="Fillet 2"
                  labelData={Info.fillet2}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="Grind Flush"
                  labelData={Info.grindFlush}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="VT Root"
                  labelData={Info.vtroot}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="VT Final"
                  labelData={Info.vtfinal}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="MT Root"
                  labelData={Info.mtroot}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="MT Final"
                  labelData={Info.mtfinal}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="MT Delay"
                  labelData={Info.mtdelay}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="5X"
                  labelData={Info.fiveXroot}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="5X Final"
                  labelData={Info.fiveXfinal}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="PT Root"
                  labelData={Info.ptroot}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="PT Final"
                  labelData={Info.ptfinal}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="UT"
                  labelData={Info.ut}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="RT"
                  labelData={Info.rt}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="JSI Remarks 1"
                  labelData={Info.jsiRemarks1}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="JSI Remarks 2"
                  labelData={Info.jsiRemarks2}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="JSI Remarks 3"
                  labelData={Info.jsiRemarks3}
                  hideIfEmpty="true"
                />
                <CustomLabelDataRow
                  label="Additional Requirements"
                  labelData={Info.additionalReq}
                  hideIfEmpty="true"
                />
              </Box>
              <Box p={.25}>
              </Box>

            </Grid>
          </Box>
        </ExpansionPanel>
      </>
    );
  } else {
    return null;
  }
};

export default Information;
