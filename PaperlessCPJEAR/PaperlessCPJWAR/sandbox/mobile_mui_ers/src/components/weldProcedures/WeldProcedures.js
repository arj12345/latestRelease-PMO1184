import { Typography } from "@material-ui/core";
import { Divider, Grid } from "@material-ui/core/";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Fab from "@material-ui/core/Fab";
import Tooltip from "@material-ui/core/Tooltip";
import { Edit, MenuBook } from "@material-ui/icons/";
import AccountTreeOutlinedIcon from "@material-ui/icons/AccountTreeOutlined";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import React, { useState } from "react";
import styled from "styled-components";
import AddWeldProcedure from "./AddWeldProcedure";
import WeldProceduresTable from "./WeldProceduresTable";
import { Link } from "react-router-dom";
import { makeStyles } from '@material-ui/core/styles';

const UserInfoStyle = styled.a`
  font-family: Roboto;
  font-size: 24px;
  font-weight: 500;
`;

const useStyles = makeStyles((theme) => ({
  fab: {
    left: theme.spacing(1),
    color: "white",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //fade("#3498db", 0.7)
    }
  },
}));

const WeldProcedures = ({
  weldProcedures,
  xref,
  handleSubmit,
  setLoadingState,
  setOpenSignDrawer
}) => {
  const classes = useStyles();

  const [activateSelect, setSelect] = useState(false);

  const weldProceduresLength = weldProcedures ? weldProcedures.length : 0;

  const title = "Weld Procedures (" + weldProceduresLength + ")";

  return (
    <>
      <Divider />
      <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}>
        <ExpansionPanelSummary expandIcon={
          <Tooltip title="Hide/Show" placement="bottom">
            <ExpandMoreIcon />
          </Tooltip>
        }>
          <AccountTreeOutlinedIcon style={{ marginRight: "10px" }} />
          <Typography variant="h6"> {title}</Typography>
        </ExpansionPanelSummary>
        {weldProcedures ? (
          <Grid container direction="column">
            {activateSelect ? (
              <Grid container>
                <Fab size="small" color="primary" aria-label="add" className={classes.fab}>
                  <Tooltip title="Turn OFF Edit Mode" placement="right" arrow>
                    <MenuBook
                      fontSize="small"
                      onClick={() => setSelect(!activateSelect)}
                    />
                  </Tooltip>
                </Fab>
                {/* <Typography variant="h6">Done</Typography> */}
              </Grid>
            ) : (
                <Grid container>
                  <Fab size="small" color="primary" aria-label="add" className={classes.fab}>
                    <Tooltip title="Turn ON Edit Mode" placement="right" arrow>
                      <Edit
                        fontSize="small"
                        onClick={() => setSelect(!activateSelect)}
                      />
                    </Tooltip>
                  </Fab>
                  <Typography
                    variant="h6"
                    style={{ marginLeft: "15px", marginTop: "5px" }}
                  >
                    Edit
                </Typography>
                </Grid>
              )}
            <WeldProceduresTable
              weldProcedures={weldProcedures}
              xref={xref}
              handleSubmit={handleSubmit}
              setLoadingState={setLoadingState}
              activateSelect={activateSelect}
              setOpenSignDrawer={setOpenSignDrawer}
            />
          </Grid>
        ) : null}
        <AddWeldProcedure
          xref={xref}
          handleSubmit={handleSubmit}
          setOpenSignDrawer={setOpenSignDrawer}
          style={{ marginTop: "10px", marginBottom: "10px" }}
        />
      </ExpansionPanel>
    </>
  );
};

export default WeldProcedures;
