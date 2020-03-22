import { withStyles } from "@material-ui/core";
import Paper from "@material-ui/core/Paper";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import React, { Component } from "react";
import OQEDetails from "./OQEDetails";

const styles = theme => ({
  root: {
    width: "100%",
    marginTop: theme.spacing(3),
    overflowX: "auto"
  },
  table: {
    minWidth: 700
  },
  active: {
    backgroundColor: "#e2e2e2"
  }
});

const showOQEDetailsInfo = oqe => {
  alert(oqe.labelName);
};

const getOQEData = oqesMap => {
  let oqeStringBuffer = [];

  let tempString = [];

  if (oqesMap) {

    // oqesMap.map((oqe, index) => {
    //   tempString.push(oqe.labelName + ": " + oqe.value + ", \n");
    //   // oqeStringBuffer.push(oqe.labelName + ": " + oqe.value + ", \n");
    // });

    oqeStringBuffer.push(
      <OQEDetails
        buttonName="Show Details"
        dialogTitle="OQE details"
        details={oqesMap}
      />
    );
  }

  // console.log(oqeStringBuffer);

  return oqeStringBuffer;
};

const createRoutingsRows = routingsMap => {
  let routingsRows = [];

  // console.log("Routing Rows");
  // console.log(routingsMap);

  routingsMap.map(routing => {
    if (routing.signatures) {
      routing.signatures.map(signature => {
        const oqesList = getOQEData(signature.oqeFieldData);
        // const oqesList = getButton();

        routingsRows.push({
          cells: [
            routing.operation,
            // routing.status,
            signature.sigStatus,
            routing.dateCompleted,
            signature.badge,
            signature.name,
            signature.nonWeldInd,
            signature.rejectDoc,
            signature.additionalInfo,
            oqesList
          ]
        });
      });
    } else {
      //No Signatures yet for this routing
      routingsRows.push({
        cells: [routing.operation, routing.status, routing.dateCompleted]
      });
    }
  });

  return routingsRows;
};

class RoutingsTableFixedSize extends Component {
  render() {
    const { classes, headings, rows, map } = this.props;

    const rowsTest = createRoutingsRows(map);

    return (
      <Paper className={classes.root}>
        <Table className={classes.table}>
          <TableHead>
            <TableRow>
              {headings.map((heading, index) => (
                <TableCell key={index} className={classes.active}>
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rowsTest.map((row, index) => (
              <TableRow key={index}>
                {row.cells.map((cell, index) => (
                  <TableCell key={index}>{cell}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    );
  }
}

export default withStyles(styles)(RoutingsTableFixedSize);
