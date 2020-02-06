import React, { Component } from "react";
import ErrorOutlineOutlined from "@material-ui/icons/ErrorOutlineOutlined";
import Typography from "@material-ui/core/Typography";

const SimpleErrorPage = ({ responseCode }) => {
  // console.log(responseCode);

  return (
    <>
      <Typography variant="h6" color="secondary" gutterBottom>
        <ErrorOutlineOutlined fontSize="large" color="secondary" />
        {responseCode.toString()}
      </Typography>
    </>
  );
};

export default SimpleErrorPage;
