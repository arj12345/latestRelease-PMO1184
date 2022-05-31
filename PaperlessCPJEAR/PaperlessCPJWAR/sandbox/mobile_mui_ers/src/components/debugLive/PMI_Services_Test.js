import Button from "@material-ui/core/Button";
import { Container, Box } from "@material-ui/core/";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React, { useState, useEffect } from "react";
import notify, { ERROR } from "../alerts/notifier";
import CustomButtonDebugLive from "./CustomButtonDebugLive";
import ClickableImage from "../pmi/ClickableImage";
import PMIViewsDisplay from "../pmi/PMIViewsDisplay";
import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE, PMI_CONFIG } from "../../Constants";
import axios from "axios";


const XREF = "XREF";

const useStyles = makeStyles(theme => ({
    cssOutlinedInput: {
        "&$cssFocused $notchedOutline": {
            borderColor: "#3498db !important"
        }
    },
    cssFocused: {},
    notchedOutline: {
        borderWidth: "1px"
    },
    cssLabel: {
        "&$cssFocused": { color: "#3498db !important" }
    },
    buttonColor: {
        color: "#3498db !important"
    }
}));


// https://pmi-searchlight-dev.ipde.gdeb.com:7111/searchlight/swagger/api/index.html
//Get View Image Service
// 1. View Name
// 2. Owning ID
// 3. Owning Rev

// Example 1
//07 - DETAIL (02)
//DISCL000835
//C

//Example 2
// 012 - A47 PLAN VIEW (013)
// DISCL022999
// A
const PMI_Services_Test = () => {
    const classes = useStyles();
    const [open, setOpen] = useState(false);
    const [pmis, setPMIS] = useState([]);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const getPMIViews = async () => {


        const xref = document.getElementById(XREF).value;
        // const url = "https://pmi-searchlight-dev.ipde.gdeb.com:7111/searchlight/api/v1/view/012%20-%20A47%20PLAN%20VIEW%20%28013%29/DISCL022999/A/image";
        // const url = "/searchlight/api/v1/view/012%20-%20A47%20PLAN%20VIEW%20%28013%29/DISCL022999/A/image";
        // const url = "/searchlight/api/v1/view/joint?xref=54121";

        const response = await axios.get(`/searchlight/api/v1/view/joint?xref=${xref}`, CREDS_ERS);

        const jsoneResponse = await response.data;

        const pmisArray = jsoneResponse && jsoneResponse[0].pmis


        pmisArray && setPMIS(pmisArray);

    };

    return (
        <>
            <CustomButtonDebugLive text="PMI Test" onClick={handleClickOpen} />

            <Dialog
                // fullScreen
                maxWidth="xl"
                open={open}
                onClose={handleClose}
                aria-labelledby="form-dialog-title"
            >
                <DialogTitle id="form-dialog-title">
                    PMI Get Views and Display Tests
          </DialogTitle>
                <DialogContent>
                    <Container
                        maxWidth="lg"
                        style={{
                            paddingTop: "10px",
                            paddingBottom: "10px",
                            marginTop: "5px",
                            borderStyle: "solid"
                        }}
                    >
                        <Grid container direction="column">

                            <TextField
                                autoFocus
                                // multiline
                                // rows={7}
                                // fullwidth
                                variant="outlined"
                                margin="dense"
                                id={XREF}
                                label="XREF"
                            />
                            <Grid item>
                                <CustomButtonDebugLive text="SUBMIT" onClick={getPMIViews} />
                            </Grid>
                        </Grid>
                        <Grid container direction="column">
                            {pmis.length > 0 && <PMIViewsDisplay pmis={pmis}/>}
                        </Grid>
                    </Container>
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={handleClose}
                        classes={{ root: classes.buttonColor }}
                    >
                        Cancel
            </Button>
                </DialogActions>


            </Dialog>
        </>
    );
};

export default PMI_Services_Test;
