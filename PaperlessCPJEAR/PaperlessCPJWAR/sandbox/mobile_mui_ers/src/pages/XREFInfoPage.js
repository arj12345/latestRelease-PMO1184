import React, { Component } from "react";
import SimpleErrorPage from "./SimpleErrorPage";

export default class XREFInfoPage extends Component {

  displayPage = data => {
    
    const {
      responseCode,
      xref,
      sequence,
      jointNumber,
      nextJob,
      drawingRev,
      hull,
      weldSpec,
      part1,
      part2,
      drawing
    } = data;

    const pageDisplay = [];

    let message = "Web Service Call Passed.";

    if (responseCode === "Unknown") {
      //Currently don't do anything
    } else if (responseCode === 200) {
      return (
        <div>
          {message}
          <br />
          XREF/SEQUENCE: {xref} / {sequence}
          <br />
          Hull: {hull}
          <br />
          Joint Number: {jointNumber}
          <br />
          Next Job: {nextJob}
          <br />
          Weld Spec: {weldSpec}
          <br />
          Part 1: {part1}
          <br />
          Part 2: {part2}
          <br />
          Drawing/Rev: {drawing} / {drawingRev}
          <br />
        </div>
      );
    } else {
      message = "Web Service Call Failed.";
      console.log(message);
      // return <ErrorMessage responseCode={responseCode}/>
      return <SimpleErrorPage responseCode={responseCode} />;
    }
  };

  render() {
    const { propsData } = this.props;

    return <div>{this.displayPage(propsData)}</div>;
  }
}
