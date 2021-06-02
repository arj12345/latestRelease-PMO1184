import React, { Component } from "react";
import ErrorOutlineOutlined from "@material-ui/icons/ErrorOutlineOutlined";
import Typography from "@material-ui/core/Typography";

const SimpleErrorPage = ({ responseCode }) => {
  console.log(responseCode);

  const detailedErrorMessage = responseCode && responseCode.response && responseCode.response.data

  debugger

  return (
    <>
      <Typography variant="h6" color="secondary" gutterBottom>
        <ErrorOutlineOutlined fontSize="large" color="secondary" />
        {responseCode.toString()}
      </Typography>
      <Typography variant="h6" color="secondary" gutterBottom>
        <ErrorOutlineOutlined fontSize="large" color="secondary" />
        {detailedErrorMessage}
      </Typography>
      <Typography variant="h6" color="secondary" gutterBottom>
        <ErrorOutlineOutlined fontSize="large" color="secondary" />
        Check that the XREF exists.  If the server is currently down.  We apologize for the inconvenience.  Try again later.
      </Typography>
    </>
  );
};

export default SimpleErrorPage;
