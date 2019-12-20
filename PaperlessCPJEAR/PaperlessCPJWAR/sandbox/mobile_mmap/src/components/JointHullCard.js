import React, { Component } from "react";
import Container from "@material-ui/core/Container";

export default class JointHullCard extends Component {
  displayPage = (jsonData, userEntry) => {
    const pageDisplay = [];
    const dataSize = jsonData.length;

    if (dataSize > 0) {
      pageDisplay.push(<h3>{dataSize} Joint Hulls</h3>);
    }

    if (jsonData.length > 0) {
      for (var j = 0; j < jsonData.length; j++) {
        const jointRecord = jsonData[j];
        const counter = j + 1;

        if (jointRecord.hullNum.startsWith(userEntry)) {
          pageDisplay.push(
            <div>
              <Container maxWidth="sm">
                <h4 align="left">
                  {counter}. Hull: {jointRecord.hullNum}
                </h4>
                {/* <ul align="center"> */}
                <ul>
                  <li align="left">Hull Code: {jointRecord.hullCode}</li>
                  <li align="left">CSA: {jointRecord.csa}</li>
                  <li align="left">Ship yard: {jointRecord.shipyard}</li>
                </ul>
              </Container>
            </div>
          );
        }
      }
    }

    return pageDisplay;
  };

  render() {
    const { jsonJointDataAll, userEntry } = this.props;

    return <div>{this.displayPage(jsonJointDataAll, userEntry)}</div>;
  }
}
