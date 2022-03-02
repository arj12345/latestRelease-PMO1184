import { Box, Typography } from "@material-ui/core";
import CircularProgress from '@material-ui/core/CircularProgress';
import Container from '@material-ui/core/Container';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import React from "react";


export default function SignProgressIndicator({ processType, userInfo, openSignProgressIndicator, loadingMessage }) {

    const username = userInfo ? userInfo.givenname + " " + userInfo.surname : ""

    const message = loadingMessage ? loadingMessage : `Recording Signature and OQEs submitted by ${username}`  //Default if no message passed in

    return (
        <>
            <Dialog
                // fullScreen
                open={openSignProgressIndicator}
                // onClose={handleNo}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogContent>
                    <Container fixed maxWidth="xl">
                        <Box style={{ marginTop: "2.5%", marginBottom: "2.5%", marginLeft: "45%" }}>
                            <CircularProgress color="primary" />
                        </Box>
                        <Box style={{ marginTop: "5px" }}>
                        <Typography variant="h6" style={{font: "serif", color: "#5F5F5F"}}>
                            {message}
                        </Typography>
                        </Box>
                        <Box style={{ marginTop: "5px", marginLeft: "30%" }}>
                        <Typography variant="h6" style={{font: "serif", color: "#5F5F5F"}}>
                            <i>... Please Wait</i>
                        </Typography>
                        </Box>
                    </Container>
                </DialogContent>

            </Dialog>
        </>
    );
}
