import React from "react";
import { Typography } from "@material-ui/core";
import { Button, Divider, Grid } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import CallSplitIcon from "@material-ui/icons/CallSplit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import AccountTreeOutlinedIcon from "@material-ui/icons/AccountTreeOutlined";
import styled from "styled-components";
import WeldProceduresTable from "./WeldProceduresTable";
import AddWeldProcedure from "./AddWeldProcedure";

const UserInfoStyle = styled.a`
  font-family: Roboto;
  font-size: 24px;
  font-weight: 500;
`;

const WeldProcedures = ({ weldProcedures, xref, handleSubmit, setLoadingState}) => {

  let title = "Weld Procedures";

  if (weldProcedures) {
    title = "Weld Procedures (" + weldProcedures.length + ")";
  }

  if (weldProcedures) {
    return (
      <>
        <Divider />
        <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
          <ExpansionPanelSummary
            expandIcon={<ExpandMoreIcon style={{ color: "white" }} />}
            style={{ backgroundColor: "#103859", color: "white" }}
          >
            <AccountTreeOutlinedIcon style={{ marginRight: "10px" }} />
            <Typography variant="h6"> {title}</Typography>
          </ExpansionPanelSummary>
          <Grid container direction="column">
            <WeldProceduresTable weldProcedures={weldProcedures} xref={xref} setLoadingState={setLoadingState}/>
          </Grid>
            <AddWeldProcedure xref={xref} handleSubmit={handleSubmit} style={{ marginTop: "10px", marginBottom: "10px"}} />
        </ExpansionPanel>
      </>
    );
  } else {
    return null;
  }
};

export default WeldProcedures;
