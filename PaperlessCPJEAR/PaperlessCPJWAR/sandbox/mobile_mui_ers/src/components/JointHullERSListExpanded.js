import React from "react";
import ClickableXREFLink from "../components/customShared/ClickableXREFLink";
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
import { Typography } from "@material-ui/core";


const useStyles = makeStyles(theme => ({
  root: {
    //width: "100%",
   // height: 375,
    marginTop: theme.spacing(1),
    overflowX: "auto"
  },
  table: {
    whiteSpace: "nowrap",
    minWidth: 700
  }
}));

const JointHullERSListExpanded = ({ jointHullXREFs, openXREFHandleSubmit, errorMessage }) => {
  const classes = useStyles();

  const getClickableXrefLink = (index, xref) =>{
    return(
      <ClickableXREFLink
          key={index}
          text={xref}
          onClick={() => openXREFHandleSubmit(xref)}
        />
    );
  }

  const showXREFTable = () => {
    return(
    <Paper className={classes.root}>
          <Table stickyHeader className={classes.table}>
            <TableHead>
              <TableRow>
                <TableCell align="center">XREF</TableCell>
                <TableCell align="left">Drawing</TableCell>
                <TableCell align="left">Joint Num</TableCell>
                <TableCell align="left">Hull</TableCell>
                <TableCell align="left">IC1</TableCell>
                <TableCell align="left">IC2</TableCell>
                <TableCell align="left">Lead Trade</TableCell>
                <TableCell align="left">Next Job</TableCell>
                <TableCell align="left">Swss Status</TableCell>
                <TableCell align="left">Cpj Status</TableCell>
                <TableCell align="left">Secondary Id</TableCell>
                <TableCell align="left">Secondary Id Ext</TableCell>
                <TableCell align="left">Part 1</TableCell>
                <TableCell align="left">Part 2</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {jointHullXREFs.map((row, index) => {
                return (
                  <TableRow key={index}>
                    <TableCell align="center">{getClickableXrefLink(index, row.xref)}</TableCell>
                    <TableCell align="left">{row.drawing}</TableCell>
                    <TableCell align="left">{row.jointNum}</TableCell>
                    <TableCell align="left">{row.hull}</TableCell>
                    <TableCell align="left">{row.ic1}</TableCell>
                    <TableCell align="left">{row.ic2}</TableCell>
                    <TableCell align="left">{row.leadTrade}</TableCell>
                    <TableCell align="left">{row.nextJob}</TableCell>
                    <TableCell align="left">{row.swssStatus}</TableCell>
                    <TableCell align="left">{row.cpjStatus}</TableCell>
                    <TableCell align="left">{row.secondaryId}</TableCell>
                    <TableCell align="left">{row.secondaryIdExt}</TableCell>
                    <TableCell align="left">{row.part1}</TableCell>
                    <TableCell align="left">{row.part2}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Paper>

    );
  };

  const showErrorMessage = () =>{
    return(
      <Typography>
        {errorMessage}
      </Typography>
    );
  }

  const showThis = jointHullXREFs.length > 0 ? showXREFTable() : errorMessage ? showErrorMessage() : null;

  return <>{showThis}</>;
};

export default JointHullERSListExpanded;
