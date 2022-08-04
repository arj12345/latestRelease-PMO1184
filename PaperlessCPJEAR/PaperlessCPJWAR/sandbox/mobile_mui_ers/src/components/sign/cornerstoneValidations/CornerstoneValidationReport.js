import React, { useState } from "react";
import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import Fab from "@material-ui/core/Fab";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import CustomButton from '../../customShared/CustomButton';
import { Box, Grid } from '@material-ui/core';
import { Typography } from '@material-ui/core';
import { makeStyles } from "@material-ui/core/styles";
import AddIcon from '@material-ui/icons/Add';
import InputLabel from '@material-ui/core/InputLabel';
import MenuItem from '@material-ui/core/MenuItem';
import FormControl from '@material-ui/core/FormControl';
import Select from '@material-ui/core/Select';
import Tooltip from "@material-ui/core/Tooltip";

const useStyles = makeStyles(theme => ({
  cssOutlinedInput: {
    '&$cssFocused $notchedOutline': {
      borderColor: '#3498db !important',
    }

  },
  cssFocused: {},
  notchedOutline: {
    borderWidth: '1px',
  },
  cssLabel: {
    '&$cssFocused': { color: '#3498db !important' }
  },
  buttonColor: {
    color: '#3498db !important'
  },
  addOverrideButton: {

    position: "fixed",
    bottom: theme.spacing(2),
    right: theme.spacing(3),
    color: "white",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad"
    }
  },
  errorText: {
    color: "red"
  },
  trainingTitle: {
    fontFamily: "Roboto",
    fontSize: "16px",
    fontWeight: 500,
    color: "#103859"
  }
  ,trainingInfo: {
    fontFamily: "Roboto",
    fontSize: "14px",
    fontWeight: 400,
    color: "rgb(111, 115, 117)"
  },
  trainingDate: {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: 400,
    color: "rgb(111, 115, 117)",
    marginTop: "12px"
  },
  trainingComment: {
    fontFamily: "Roboto",
    fontSize: "14px",
    fontWeight: 300,
    color: "#103859",
    marginTop: "20px",
    lineHeight: "20p"
  },
  root: {
    display: "flex",
    marginBottom: "2rem",
    flexDirection: 'row'
  },

}));

const CornerstoneValidationReport = ({openValidationReport, setOpenValidationReport, openCloseSignDrawer, expiredTrainings, drawerState}) => {
  const classes = useStyles();
  // console.log("ExpiredTrainings On Re Render")
  // console.log(expiredTrainings)
  // expiredTrainings.map((training, index) => {
  //   console.log(training)
  //   // <Typography>Test {training.title}</Typography>
  //   })

  // const [open, setOpen] = useState(false);

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };

  const handleClose = () => {
    if(drawerState===false){
      setOpenValidationReport(false);
      openCloseSignDrawer()
    }
    else{
      setOpenValidationReport(false);
    }
  };

  return (
    <>  
      {expiredTrainings === "The badge provided was not found in cornerstone" ? 
      (
      <Dialog
        open={openValidationReport}
        onClose={handleClose}
        >
        <DialogTitle>The Badge Provided Was Not Found In Cornerstone, You Will Not Be Able To Sign Until This Is Resolved</DialogTitle>
        <DialogActions>
        <CustomButton text="Close" onClick={handleClose}/>
        </DialogActions>
        
        </Dialog>

      )
      :
      (

      <Dialog
        open={openValidationReport}
        onClose={handleClose}
        >
        <DialogTitle>You Have Expired Training In Cornerstone, You Will Not Be Able To Sign Until All Training Is Up To Date</DialogTitle>
        <DialogContent>
        {expiredTrainings.map((training, index) => {
          return (
            <Box key={index} className={classes.root}>
            
            <Grid container direction="column">
              {/* <Grid container direction="row" spacing={2} style={{ marginBottom: "1px" }}> */}
                <Grid item>
                  <font className={classes.trainingTitle}>
                    <b>{training.title}</b>
                  </font>
                </Grid>
    
                <Grid item>
                  <font className={classes.trainingInfo}>
                    Course Code: {training.courseCode}
                  </font>
                </Grid>
                <Grid item>
                  <font className={classes.trainingInfo}>
                    Status: {training.status}
                  </font>
                </Grid>
                <Grid item>
                  <font className={classes.trainingInfo}>
                    Days Due: {training.daysDue}
                  </font>
                </Grid>
              {/* </Grid> */}
            </Grid>
    
          </Box>
            );
          })
        }
        </DialogContent>
        <DialogActions>
        <CustomButton text="Close" onClick={handleClose}/>
        </DialogActions>
        
        </Dialog>

      )
      }
        
        
    </>
  );
};

export default CornerstoneValidationReport;
