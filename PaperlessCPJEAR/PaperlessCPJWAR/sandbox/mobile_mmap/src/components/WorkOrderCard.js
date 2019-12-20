import React, { Component } from "react";
import Container from "@material-ui/core/Container";

export default class WorkOrderCard extends Component {
  displayPage = (jsonData, userEntry) => {
    const pageDisplay = [];
    const dataSize = jsonData.length;

    console.log("INSIDE DISPLAY" + jsonData)

    if (dataSize > 0) {
      pageDisplay.push(<h3>{dataSize} Total Work Orders</h3>);
    }

    let newCounter = 0;

    if (jsonData.length > 0) {
      for (var j = 0; j < jsonData.length; j++) {
        const record = jsonData[j];
        const foundMatch = false;

        const workOrder = record.order_nbr;
        const activityOrCC = record.activityOrCC;
        const completedTime = record.completed_time;
        const comments = record.comments;
        // const activityCC = 'CC: ' + jitOrder.activityOrCC;
        // const initializedTime = '  Init. Time: ' + jitOrder.initTime;
        // const partNumber = '    Part #: ' + jitOrder.partNumber;
        // const workOrder = jitOrder.order_nbr;
        // const completedTime = jitOrder.completed_time;
        // const comments = jitOrder.comments;

        console.log(userEntry);
        // console.log(pageDisplay.length)
        // console.log(pageDisplay)
        console.log(foundMatch);

        if (workOrder && foundMatch === false) {
          if (workOrder.startsWith(userEntry)) {
            newCounter++;
            foundMatch = true;
            console.log("MATCHED " + foundMatch);

            pageDisplay.push(
              <div>
                <Container maxWidth="sm">
                  <h4 align="left">
                    {newCounter}. Work Order: {workOrder}
                  </h4>
                  {/* <ul align="center"> */}
                  <ul>
                    <li align="left">
                      <b>CC:</b> {activityOrCC}
                    </li>
                    <li align="left">
                      <b>Part Number:</b> {record.partNumber}
                    </li>
                    <li align="left">
                      <b>Initialized Time:</b> {record.initTime}
                    </li>
                    <li align="left">
                      <b>Completed Time:</b> {completedTime}
                    </li>
                    <li align="left">{comments}</li>
                  </ul>
                </Container>
              </div>
            );
          }
        }

        if (activityOrCC && foundMatch === false) {
          if (activityOrCC.startsWith(userEntry)) {
            newCounter++;
            foundMatch = true;

            pageDisplay.push(
              <div>
                <Container maxWidth="sm">
                  <h4 align="left">
                    {newCounter}. Work Order: {workOrder}
                  </h4>
                  {/* <ul align="center"> */}
                  <ul>
                    <li align="left">
                      <b>CC:</b> {activityOrCC}
                    </li>
                    <li align="left">
                      <b>Part Number:</b> {record.partNumber}
                    </li>
                    <li align="left">
                      <b>Initialized Time:</b> {record.initTime}
                    </li>
                    <li align="left">
                      <b>Completed Time:</b> {completedTime}
                    </li>
                    <li align="left">{comments}</li>
                  </ul>
                </Container>
              </div>
            );
          }
        }

        if (completedTime && foundMatch === false) {
          if (completedTime.startsWith(userEntry)) {
            newCounter++;
            foundMatch = true;

            pageDisplay.push(
              <div>
                <Container maxWidth="sm">
                  <h4 align="left">
                    {newCounter}. Work Order: {workOrder}
                  </h4>
                  {/* <ul align="center"> */}
                  <ul>
                    <li align="left">
                      <b>CC:</b> {activityOrCC}
                    </li>
                    <li align="left">
                      <b>Part Number:</b> {record.partNumber}
                    </li>
                    <li align="left">
                      <b>Initialized Time:</b> {record.initTime}
                    </li>
                    <li align="left">
                      <b>Completed Time:</b> {completedTime}
                    </li>
                    <li align="left">{comments}</li>
                  </ul>
                </Container>
              </div>
            );
          }
        }
      }
    }

    return pageDisplay;
  };

  render() {
    const { allJSONRecords, userEntry } = this.props;

    return <div>{this.displayPage(allJSONRecords, userEntry)}</div>;
  }
}
