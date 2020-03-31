import React from "react";
// import RoutingsOQERow from "./RoutingsOQERow";
import ERSTables from "./ERSTables";
import { Box, CircularProgress, Container } from "@material-ui/core/";

const propTypes = {};
const defaultProps = {};

const header = [
  {
    title: "Activity or CC",
    field: "actCC"
  },
  { title: "Part Number", field: "partNumber" },
  {
    title: "Order Number",
    field: "orderNumber"
  },
  {
    title: "Initialized Time",
    field: "initTime"
  },
  {
    title: "Completed Time",
    field: "completed_time"
  },
  {
    title: "Completed",
    field: "execution_completed",
    cellStyle: {
      width: 5,
      minWidth: 5,
      maxWidth: 5,
    },
    headerStyle: {
      width: 5,
      minWidth: 5,
      maxWidth: 5,
    }
  },
  {
    title: "Comments",
    field: "comments",
    cellStyle: {
      width: 700,
      minWidth: 700,
      fontSize: "12px" //Reduce the size of the additiona requirements to better fit inside of table cell.
    },
    headerStyle: {
      width: 700,
      minWidth: 700
      // fontSize: "6px"
    }
  }
];

const prepareRows = workOrdersMap => {
  let rows = [];

  // console.log("Joint Hull Rows");
  // console.log(joinHulls);

  workOrdersMap.map((workOrder, index) => {
    rows.push({
      key: index,
      actCC: workOrder.activityOrCC,
      initTime: workOrder.initTime,
      partNumber: workOrder.partNumber,
      orderNumber: workOrder.order_nbr,
      execution_completed: workOrder.execution_completed,
      completed_time: workOrder.completed_time,
      comments: workOrder.comments
    });
  });
  return rows;
};

const PrepAndShowWorkOrdersTable = ({ workOrders, totalWorkOrderCount }) => {

  const rows = prepareRows(workOrders);
  const tableTitle = totalWorkOrderCount +  " Just In Time Work Orders";

  return (
    <>
      <ERSTables
        tableTitle={tableTitle}
        header={header}
        rows={rows}
        detailsTT="Show Details Objective Quality Evidence"
      />
    </>
  );
};

PrepAndShowWorkOrdersTable.propTypes = propTypes;
PrepAndShowWorkOrdersTable.defaultProps = defaultProps;

export default PrepAndShowWorkOrdersTable;
