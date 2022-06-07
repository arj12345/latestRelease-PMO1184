import React from "react";
//import ClickableXREFLink from "../components/customShared/ClickableXREFLink";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import TableContainer from "@material-ui/core/TableContainer";
import Text from "@material-ui/core/Typography";
import Paper from "@material-ui/core/Paper";
import { Typography, Button } from "@material-ui/core";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import CancelIcon from '@material-ui/icons/Cancel';


const useStyles = makeStyles(theme => ({
  root: {
    //width: "100%",
    // height: 375,
    marginTop: theme.spacing(1),
    overflowX: "auto"
  },
  table: {
    whiteSpace: "normal",
    wordWrap: 'break-word',
    minWidth: 700
  }
}));

const OverridesList = ({ overridesRows, handleSubmit, setOpenDisable, setDisablingRow, errorMessage }) => {
  const classes = useStyles();

  const handleOpenDisable = event =>{
    const rowToDisable = event.currentTarget.value;

    setDisablingRow(rowToDisable)
    setOpenDisable(true)
  }
 

  const getCheckBox = (index, active) => {
    if(active === "Y"){
    return (
      <CheckCircleIcon key={index} style={{ color: "green" }} />
    );
    }
    else{
      return (
        <CancelIcon key={index} style={{ color: "grey" }} />
      );
    }
  }

  const getDisableButton = (index, row) => {
    if (row.active === "Y") {
      return(<Button variant="contained" color="secondary" size="medium" value={index} onClick={handleOpenDisable} key={index}>DISABLE</Button>);
    }  //onClick={handleChange}  style={{marginTop: "15px", minWidth: "100px"}
  }

  const showOverridesTable = () => {
    return (
      <Paper className={classes.root}>
        <Table stickyHeader className={classes.table}>
          <TableHead>
            <TableRow>
              <TableCell align="center">Badge</TableCell>
              <TableCell align="left">Routing Type</TableCell>
              <TableCell align="left">Override Type</TableCell>
              <TableCell align="left">Override Comment</TableCell>
              <TableCell align="left">Active</TableCell>
              <TableCell align="left">Enabled Time</TableCell>
              <TableCell align="left">Enabled Badge</TableCell>
              <TableCell align="left">Disabled Time</TableCell>
              <TableCell align="left">Disabled Badge</TableCell>
              <TableCell align="left">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {overridesRows.map((row, index) => {
              return (
                <TableRow key={index}>
                  <TableCell align="center">{row.badge}</TableCell>
                  <TableCell align="left">{row.routingType}</TableCell>
                  <TableCell align="left">{row.validationType}</TableCell>
                  <TableCell align="left">{row.overrideComment}</TableCell>
                  <TableCell align="left">{getCheckBox(index, row.active)}</TableCell>
                  <TableCell align="left">{row.enabledTime}</TableCell>
                  <TableCell align="left">{row.enabledBadge}</TableCell>
                  <TableCell align="left">{row.disabledTime}</TableCell>
                  <TableCell align="left">{row.disabledBadge}</TableCell>
                  <TableCell align="left">{getDisableButton(index, row)}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Paper>

    );
  };

  const showErrorMessage = () => {
    return (
      <Typography>
        {errorMessage}
      </Typography>
    );
  }

  const showThis = overridesRows.length > 0 ? showOverridesTable() : errorMessage ? showErrorMessage() : null;

  return <>{showThis}</>;
};

export default OverridesList;
