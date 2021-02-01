import Box from "@material-ui/core/Box";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import React from "react";
import Draggable from "react-draggable";
import CustomLabelDataRow from "../customShared/CustomLabelDataRow";
import ReportContent from "./ReportContent";

function PaperComponent(props) {
  return (
    <Draggable
      handle="#draggable-dialog-title"
      cancel={'[class*="MuiDialogContent-root"]'}
    >
      <Paper {...props} />
    </Draggable>
  );
}

export default function ServicesReport({ records, title }) {
  const [open, setOpen] = React.useState(false);

  console.log("Service Report:" + records);
  console.log("Service Report Title:" + title);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  function getListOfLabels(table) {
    const customLabelsList = [];

    table.map((record, index) => {
      for (let columnField in record) {
        // document.write(columnField + " = " + record[columnField] + "<br>");
        customLabelsList.push(
          <CustomLabelDataRow
            key={index}
            label={columnField}
            labelData={record[columnField]}
            customColor="#2ecc71"
          />
        );
      }
    });

    return customLabelsList;
  }

  const getAllCustumLabels = response => {
    const customLabelsList = [];

    if (response) {
      const responseLength = Object.keys(response).length;
      const responseMap = Object.keys(response);

      //At this point PPLSCPJ json array can contain a list of data records or a nested array of tables and the corresponding table records.
      //  We will need to parse through the json to determine if it is one table or multiple tables.
      console.log("Possible Tables: " + responseLength);

      responseMap.map((record, index) => {
        console.log(record);
        //   console.log("Records length:" + Object.keys(record).length);
        // console.log("Record Key" + Object.keys(record));
        //   const paginSize = response[record].length;

        //For PPLSCPJ Services that hit only one table these records are always a number e.g.  0, 1, 2, 3 etc..
        //  For any services that return data from multiple tables such as gatherAllData it provides a String value. e.g.  comments, routings
        //  This we will define as the table list.
        isNaN(record)
          ? // console.log("Not a Number Found:" + record),
            // printTableRecords(getListOfLabels(response[record]), record)
            customLabelsList.push(getListOfLabels(response[record]))
          : null;
      });
    }

    return customLabelsList;
  };

  return (
    <div>
      <Button variant="outlined" color="primary" onClick={handleClickOpen}>
        Generate Report
      </Button>
      <Dialog
        fullScreen
        open={open}
        onClose={handleClose}
        PaperComponent={PaperComponent}
        aria-labelledby="draggable-dialog-title"
      >
        <DialogTitle style={{ cursor: "move" }} id="draggable-dialog-title">
          Web Services Report
        </DialogTitle>
        <DialogContent>
          <DialogContentText>This Web Services Report does not currently work!</DialogContentText>
          <Grid container direction="row">
            <Box p={1}>
              {/* <EBServiceAllDataInfoSection ebGatherAllData={records} /> */}
              {getAllCustumLabels(records)}
              <ReportContent />
            </Box>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClose} color="primary">
            Cancel
          </Button>
          <Button onClick={handleClose} color="primary">
            Print
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
