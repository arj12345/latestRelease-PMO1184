import React, { useEffect, useState } from "react";
import OverridesList from "./OverridesList";
import { makeStyles, useTheme } from '@material-ui/core/styles';
import { useHistory } from "react-router-dom";
import { MOBILE_ERS_BASE, EBDT_BASE, CREDS_LOCAL, CREDS_ERS } from "../../Constants";
import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { Link } from "react-router-dom";
//import Feather from '../images/Feather.svg';
import CustomButton from "../customShared/CustomButton";
import { MuiThemeProvider, createTheme } from "@material-ui/core/styles";
import ERSAlerts from "../alerts/ERSAlerts";
import SupervisorAccount from "@material-ui/icons/SupervisorAccount";
import Gavel  from '@material-ui/icons/Gavel';
import AddIcon from '@material-ui/icons/Add';
import AddOverride from "./AddOverride";
import { convertUTCDateToLocalDate } from "../helpers/cpjUtils";
import {
  Box,
  CircularProgress,
  Container,
  Toolbar,
  Grid,
  Typography,
  CardMedia,
  AppBar,
  TextField,
  Dialog,
  Button,
  Fab,
  DialogTitle,
  DialogContent,
} from "@material-ui/core/";

const theme = createTheme({});

theme.overrides = {
  MuiOutlinedInput: {
    root: {
      "&$focused $notchedOutline": {
        borderColor: "#3498db",
        borderWidth: 1
      },
      backgroundColor: "#ffffff"
    }
  },
  MuiInputLabel: {
    root: {
      "&$focused": {
        color: "#3498db !important"
      }
    }
  }
};

const useStyles = makeStyles(theme => ({
  logo: {
    height: "3rem",
    width: "2.5rem",
    color: "#ffffff"
  },
  toolbar: {
    height: 85,
    display: 'flex',
    backgroundColor: '#103859',
    //alignItems: 'left',
    //justifyContent: 'flex-start',
    padding: theme.spacing(0, 1),
    //padding: 0,
    ...theme.mixins.toolbar,
  },
  titleStyle: {
    fontFamily: 'Roboto',
    fontSize: '1.7rem',
    fontWeight: '400',
    color: '#ffffff',
    textAlign: 'center',
    marginLeft: 16,
  },
  removePadding:{
    padding: 0,
  },
  flexStart:{
    justifyContent: 'flex-start',
  },
  flexEnd:{
    justifyContent: 'flex-end',
  },
  rightToolbar: {
    marginLeft: "auto",
  },
  buttonColor: {
    color: "#3498db !important"
  },
  buttonColorWhite: {
    color: "white"
  },
  addOverrideButton: {
    color: "white",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad"
    }
  },

  
}));

const OverridesPage = ({xref, xrefSequence, processType, handleSubmit, userInfo, allJSONData, updateOverrides, overrides})=> {
    const classes = useStyles();
    const [overridesRows, setOverridesRows] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");
    const [open, setOpen] = useState(false);
    const [openDisable, setOpenDisable] = useState(false);
    const [disablingRow, setDisablingRow] = useState([]);

    const gatherAllRoutings = () => {
      const routings = []
  
      if(allJSONData.ebGatherAllData){
        let i
        for(i of allJSONData.ebGatherAllData.routingsSummary){
          routings.push(i.routingType)
        }
      }
  
      return routings
    }

    const routings = gatherAllRoutings();

    const handleClickOpen = () => {
      //When the Manage Overrides is open we want to get the latest set from service call in case some new ones were added since the main page was loaded.
      getOverrides();
      // prepareRows(overrides)
      
      setOpen(true);
    };

    const getOverrides = () => {
      const url = `getOverrides/${xref}/${xrefSequence}/${processType}`;
  
      loadWebServiceCall(url);
    };
    
  
  const loadWebServiceCall = webServiceURL => {
    const wsURL = `${MOBILE_ERS_BASE}/${webServiceURL}`;
  
    axios
      .get(wsURL, CREDS_LOCAL)
      .then(response => {
        const res = response.data.data;
  
        //this is added because when we add an override we do not do a full refresh of the entire xref
        //we need to update the parent state object so that the override will work right away
        updateOverrides(res)

        prepareRows(res)
  
      },
      error => {
        if (error.response.data.message) {
          notify(error.response.data.message, ERROR);
          setErrorMessage("There was an error retrieving the overrides for this xref and sequence. Please refresh the page and try again.")
        }
        else {
          notify(error.toString(), ERROR);
          setErrorMessage("There was an error retrieving the overrides for this xref and sequence. Please refresh the page and try again.")
        }
      });
  };
  
  const handleDisableService = () =>{
    const rowToDisable = overridesRows[disablingRow]

    const bodyDisableOverride = {

      xrefId: rowToDisable.xrefId,
      xrefSeq: rowToDisable.xrefSeq,
      routingType: rowToDisable.routingType,
      processType: rowToDisable.processType,
      badge: rowToDisable.badge,
      validationType: rowToDisable.validationType,
      disabledUsername: userInfo.surname,
      disabledBadge: userInfo.badge,
    }

    disableOverrideService(bodyDisableOverride)
  }

  const handleDisableClose = () =>{
    setOpenDisable(false)
  }




  const disableOverrideService = (payload) => {
    const axios = require("axios");

    const url = "/Mobile_ERS/rest/disableOverride";

    return axios
      .post(url, payload, CREDS_LOCAL)
      .then(res => {
        console.log(res)
        console.log(res.data.success)
        if (res.data.success) {

          handleDisableClose();
          notify(res.data.message, SUCCESS);
          setOverridesRows([])
          getOverrides()
        }
      },
      error => {
        if (error.response.data.message) {
          notify(error.response.data.message, ERROR);
        }
        else {
          notify(error.toString(), ERROR);
        }
      });
  };
  
  const prepareRows = (overridesMap) => {
  
    console.log("MAP: " + overridesMap)
  
    const tempOverridesList = []

    overridesMap.map((override, index) => {
  
      //Format the date coming from the server from GMT to easier to read local time.
      const formattedEnabledDate = convertUTCDateToLocalDate(
        new Date(override.enabledTime)
      );
      let disabledTime

      if(override.disabledTime){
        disabledTime = convertUTCDateToLocalDate(
          new Date(override.disabledTime)
        );
      }



      tempOverridesList.push({
            key: index,
            xrefId: override.id.xrefId,
            xrefSeq: override.id.xrefSeq,
            badge: override.id.badge,
            processType: override.id.processType,
            routingType: override.id.routingType,
            validationType: override.id.validationType,
            overrideComment: override.overrideComment,
            active: override.active, 
            enabledTime: formattedEnabledDate,
            enabledBadge: override.enabledBadge,
            disabledTime: disabledTime,
            disabledBadge: override.disabledBadge
          });
  
    });

    if(!tempOverridesList.length>0){
      setErrorMessage("There are no existing overrides for this xref and sequence. Click the blue (+) button to add an override.")
    }
  
    setOverridesRows(tempOverridesList);
  };

    const handleClose = () => {
      setOpen(false);
    };

    const getDialogContent = () => {
      return(
        <div>
        <Typography> Badge: {overridesRows[disablingRow].badge}</Typography>
        <Typography> Routing: {overridesRows[disablingRow].routingType}</Typography>
        <Typography> Override Type: {overridesRows[disablingRow].validationType}</Typography>
        </div>
        )

      
    }

    const toolbar = () =>{
      return(
          <Grid>
            <Toolbar className={classes.toolbar} >
            <section >
            <Toolbar>
            <Gavel className={classes.logo}  />
            <Typography className={classes.titleStyle} align="left">
              MANAGE OVERRIDES
            </Typography>
            </Toolbar>
            </section>
            <section className={classes.rightToolbar}>
            <Toolbar>
            <Button
              onClick={handleClose}
              classes={{ root: classes.buttonColorWhite }}
            >
              Exit
            </Button>
            </Toolbar>
            </section>
            </Toolbar>
          </Grid>
          
      );
    }

    return (
        <div>
          <MuiThemeProvider theme={theme}>
          <Gavel onClick={handleClickOpen} />
          <Dialog
            fullScreen
            fullWidth={true}
            maxWidth="xl"
            open={open}
            aria-labelledby="form-dialog-title"
          >
          <Container
            display="flex"
            maxWidth={true}
            className={classes.removePadding}
            spacing={1}
            style={{ backgroundColor: "#ecf0f1", minHeight:"100vh"}} //This container is here strictly to add a grey background of 100vh even if the table is very small (example only a few records so it doesnt fill up the screen)
          >
          <Container
              display="flex"
              maxWidth={true}
              className={classes.removePadding}
              spacing={1}
              style={{ backgroundColor: "#ecf0f1", backgroundSize: "100%"}}
            >
            {toolbar()}
            
            {!(overridesRows.length>0) && !errorMessage ?
              (
                <Container>
                  <Box style={{ marginTop: "10%", marginLeft: "50%" }}>
                    <CircularProgress style={{ color: "#3498db" }} />
                  </Box>
                  <Box style={{ marginTop: "5px", marginLeft: "50%" }}>
                    Loading....
                </Box>
                </Container>
              ) :
                (

            <Grid style={{ padding: 16 }}>
              <OverridesList
                xref={xref}
                xrefSeq={xrefSequence}
                overridesRows={overridesRows}
                handleSubmit={handleSubmit}
                setOpenDisable={setOpenDisable}
                setDisablingRow={setDisablingRow}
                errorMessage={errorMessage}
              />
              
            </Grid>
            )
            
            }
            <Toolbar className={classes.flexEnd}>
              <AddOverride  xref={xref} xrefSequence={xrefSequence} processType={processType} userInfo={userInfo} handleSubmit={handleSubmit} routings={routings} setOverridesRows={setOverridesRows} getOverrides={getOverrides}/>
            </Toolbar>

              {openDisable === true ? (
                <Dialog
                  open={openDisable}
                  //disableBackdropClick={true}
                  aria-labelledby="form-dialog-title"
                >
                  <DialogTitle id="form-dialog-title">
                    Are you sure you want to disable this override?
                    </DialogTitle>
                  <DialogContent>
                  {getDialogContent()}
                  <Toolbar classes={{root: classes.flexEnd}}>
                    <Button onClick={e => handleDisableClose()}  classes={{ root: classes.buttonColor }}>
                      Cancel
                    </Button>
                    <CustomButton text="Submit" onClick={e => handleDisableService()}/>
                    </Toolbar>
                  </DialogContent>

                </Dialog>
              ) : null}

            </Container>
            </Container>
            <ERSAlerts />
            </Dialog>
          </MuiThemeProvider>
        </div>
    );
};

export default OverridesPage;

