import { createMuiTheme, MuiThemeProvider } from "@material-ui/core/styles";
import AddBox from "@material-ui/icons/AddBox";
import ArrowUpward from "@material-ui/icons/ArrowUpward";
import Check from "@material-ui/icons/Check";
import ChevronLeft from "@material-ui/icons/ChevronLeft";
import ChevronRight from "@material-ui/icons/ChevronRight";
import Clear from "@material-ui/icons/Clear";
import DeleteOutline from "@material-ui/icons/DeleteOutline";
import Edit from "@material-ui/icons/Edit";
import FilterList from "@material-ui/icons/FilterList";
import FirstPage from "@material-ui/icons/FirstPage";
import LastPage from "@material-ui/icons/LastPage";
import Remove from "@material-ui/icons/Remove";
import Restore from "@material-ui/icons/Restore";
import SaveAlt from "@material-ui/icons/SaveAlt";
import Search from "@material-ui/icons/Search";
import ViewColumn from "@material-ui/icons/ViewColumn";
import MaterialTable from "material-table";
import React, { forwardRef } from "react";
import AdminUpdateActions from "./AdminUpdateActions";

const theme = createMuiTheme({});

theme.overrides = {
  MuiInput: {
    root: {
      "&:after": {
        borderBottomColor: "#3498db !important"
      }
    }
  }
};

const tableIcons = {
  Add: forwardRef((props, ref) => <AddBox {...props} ref={ref} />),
  Check: forwardRef((props, ref) => <Check {...props} ref={ref} />),
  Clear: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
  Delete: forwardRef((props, ref) => <DeleteOutline {...props} ref={ref} />),
  Restore: forwardRef((props, ref) => <Restore {...props} ref={ref} />),
  DetailPanel: forwardRef((props, ref) => (
    <ChevronRight {...props} ref={ref} />
  )),
  // DetailPanel: forwardRef((props, ref) => <AcUnit {...props} ref={ref} />),
  // DetailPanel:  () => 'OQE',
  Edit: forwardRef((props, ref) => <Edit {...props} ref={ref} />),
  Export: forwardRef((props, ref) => <SaveAlt {...props} ref={ref} />),
  Filter: forwardRef((props, ref) => <FilterList {...props} ref={ref} />),
  FirstPage: forwardRef((props, ref) => <FirstPage {...props} ref={ref} />),
  LastPage: forwardRef((props, ref) => <LastPage {...props} ref={ref} />),
  NextPage: forwardRef((props, ref) => <ChevronRight {...props} ref={ref} />),
  PreviousPage: forwardRef((props, ref) => (
    <ChevronLeft {...props} ref={ref} />
  )),
  ResetSearch: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
  Search: forwardRef((props, ref) => <Search {...props} ref={ref} />),
  SortArrow: forwardRef((props, ref) => <ArrowUpward {...props} ref={ref} />),
  ThirdStateCheck: forwardRef((props, ref) => <Remove {...props} ref={ref} />),
  ViewColumn: forwardRef((props, ref) => <ViewColumn {...props} ref={ref} />),
  ShowNothing: () => ""
};

const AdminUpdateTable = ({
  tableTitle,
  header,
  rows,
  detailsTT,
  sortable,
  searchable,
  showToolBar,
  updateRecordToKick,
  updateRecordToPrev,
  clearUnnecessaryRecords,
  setPKComment
}) => {
  const detailsToolTip = detailsTT.toString();

  const sortFlag = sortable ? sortable : false; //Set Sort flag if passed in as prop else default to false
  const searchFlag = searchable ? searchable : false; //Set Search flag if passed in as prop else default to false
  const toolBarFlag = showToolBar ? showToolBar : false; //Set Show Tool Bar flag if passed in as prop else default to false.  For Search to appear, this will need to be true.

  const getRowDataDetails = rowData => {
    if (rowData.details) {
      return <div>{rowData.details}</div>;
    } else return null;
  };

  // const getRowColor = rowData => {
  //   // console.log(`RowData ${rowData.currentRouting}`);
  //   if (rowData.auStatus === "K") {
  //     return "#55efc4"; //Light Greenish Blue
  //   } else if (rowData.auStatus === "P") {
  //     return "#1abc9c"; //Light Greenish Blue
  //   }
  // };

  return (
    <div>
      <MuiThemeProvider theme={theme}>
        <MaterialTable
          icons={tableIcons}
          title={tableTitle}
          // columns={header}

          columns={[
            ...header,
            {
              field: "auChoices",
              title: "Admin Update Selections",
              render: rowData => (
                <AdminUpdateActions
                  rowData={rowData}
                  updateRecordToKick={updateRecordToKick}
                  updateRecordToPrev={updateRecordToPrev}
                  clearUnnecessaryRecords={clearUnnecessaryRecords}
                  setPKComment={setPKComment}
                />
              )
            }
          ]}
          data={rows}
          options={{
            paging: false,
            toolbar: toolBarFlag,
            showTitle: false,
            draggable: false,
            sorting: sortFlag,
            search: searchFlag,
            actionsColumnIndex: -1,
            // rowStyle: rowData => ({
            //   backgroundColor: getRowColor(rowData) //Turqoise
            // })
          }}
          detailPanel={[
            rowData =>
              rowData.details
                ? {
                    tooltip: detailsToolTip,
                    render: () => getRowDataDetails(rowData)
                  }
                : {
                    icon: tableIcons.ShowNothing, //Hide the OQE Details Icon if there are zero OQE associated with this row.
                    disabled: true, //Probably not needed anymore now that we are hiding the icon.
                    render: () => null //Required for details Panel else things go Kaboom!!
                  }
          ]}
        />
      </MuiThemeProvider>
    </div>
  );
};

export default AdminUpdateTable;
