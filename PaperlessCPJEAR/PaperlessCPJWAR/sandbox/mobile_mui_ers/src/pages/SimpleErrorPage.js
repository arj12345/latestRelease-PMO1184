import React, { Component } from "react";
import ErrorOutlineOutlined from "@material-ui/icons/ErrorOutlineOutlined";
import Typography from "@material-ui/core/Typography";

export default class SimpleErrorPage extends Component {
  render() {
    const { responseCode } = this.props;

    console.log(responseCode);

    return (
      <>
        <Typography variant="h6" color="secondary" gutterBottom>
          <ErrorOutlineOutlined fontSize="large" color="secondary" />{" "}
          Error on XREF Search
          {/* {responseCode.toString()} */}
        </Typography>
      </>
    );
  }
}
