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
import SaveAlt from "@material-ui/icons/SaveAlt";
import Search from "@material-ui/icons/Search";
import ViewColumn from "@material-ui/icons/ViewColumn";
import MaterialTable from "material-table";
import React, { forwardRef } from "react";

const tableIcons = {
  Add: forwardRef((props, ref) => <AddBox {...props} ref={ref} />),
  Check: forwardRef((props, ref) => <Check {...props} ref={ref} />),
  Clear: forwardRef((props, ref) => <Clear {...props} ref={ref} />),
  Delete: forwardRef((props, ref) => <DeleteOutline {...props} ref={ref} />),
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
  ViewColumn: forwardRef((props, ref) => <ViewColumn {...props} ref={ref} />)
};

const ERSTables = ({ tableTitle, header, rows, detailsTT }) => {

  // const detailsToolTip = detailsTT.toString();


  return (
    <MaterialTable
      icons={tableIcons}
      title={tableTitle}
      columns={header}
      data={rows}
      options={{
        paging: true,
        pageSize: 50,
        pageSizeOptions: [50, 100, 250, 5000, 10000],
        // toolbar: true,
        showTitle: true,
        // draggable: true,
        // tableLayout: "fixed",
        search: true
      }}
      // detailPanel={[
      //   {
      //     tooltip: "Show Details (Objective Quality Evidence)",
      //     // tooltip: {detailsToolTip},
      //     render: rowData => {
      //       return (
      //         <div
      //         // style={{
      //         //   fontSize: 18,
      //         //   textAlign: "center",
      //         //   color: "black"
      //         //   //   backgroundColor: "#43A047"
      //         // }}
      //         >
      //           {rowData.details}
      //         </div>
      //       );
      //     }
      //   }
      // ]}
    />
  );
};

export default ERSTables;
