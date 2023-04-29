import { Box, Typography } from "@material-ui/core";
import CircularProgress from "@material-ui/core/CircularProgress";
import Container from "@material-ui/core/Container";
import Dialog from "@material-ui/core/Dialog";
import DialogContent from "@material-ui/core/DialogContent";
import React from "react";

export default function ValidatingIndicator({
  userInfo,
  openValidatingIndicator,
  loadingMessage,
}) {
  const username = userInfo ? userInfo.givenname + " " + userInfo.surname : "";

  const message = loadingMessage ? loadingMessage : `TBD ???`; //Default if no message passed in

  return (
    <>
      <Dialog minWidth="lg" open={openValidatingIndicator}>
        <DialogContent>
          <Container>
            <CircularProgress color="primary" />
            <Typography
              variant="h6"
              style={{ font: "serif", color: "#5F5F5F" }}
            >
              Please Wait .... {message}
            </Typography>
          </Container>
        </DialogContent>
      </Dialog>
    </>
  );
}
