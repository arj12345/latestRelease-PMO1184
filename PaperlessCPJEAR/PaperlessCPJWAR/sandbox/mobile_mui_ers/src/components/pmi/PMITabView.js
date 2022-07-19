import { Typography } from "@material-ui/core";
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
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import ClickableImage from "../pmi/ClickableImage";
import PMIViewsDisplay from "../pmi/PMIViewsDisplay";
import PMIListViews from "../pmi/PMIListViews";
import PMIServices from "../pmi/PMIServices";
import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE, PMI_CONFIG } from "../../Constants";
import axios from "axios";

const PMITabView = ({ xref, tab }) => {

  const [pmis, setPMIS] = useState([]);

  const displayTabView = () => {
    
    if (tab === 0)
      return (

        <>
          <Grid container direction="column">
            {pmis.length > 0 && <PMIViewsDisplay pmis={pmis} />}
          </Grid>
        </>
      )
    else if (tab === 1)
      return (

        <>
          <Grid container direction="column">
            {pmis.length > 0 && <PMIListViews pmis={pmis} />}
          </Grid>
        </>
      )
  }

  React.useEffect(() => {

    const pmiServ = new PMIServices(xref);

    pmiServ.getViews().then((response) => {

      const pmisArray = response && response[0].pmis
      // const pmisArray = response && response[0]

      pmisArray && setPMIS(pmisArray);

      // console.log(pmisArray)
      // notify(`Got ${pmisArray.length} PMI Views!!`, SUCCESS);
    }).catch(error => {
      // notify("Failed getting PMI Views " + error.toString(), ERROR);  //TODO Activate this once getViews Service is working again.
    })
  }, []);

  return (
    <>
      {displayTabView()}
    </>
  );
};

export default PMITabView;
