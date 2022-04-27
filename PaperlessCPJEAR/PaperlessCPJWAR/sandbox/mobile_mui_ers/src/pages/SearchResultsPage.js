import React, { useEffect, useState } from "react";
import JointHullERSListExpanded from "../components/JointHullERSListExpanded";
import { makeStyles, useTheme } from '@material-ui/core/styles';
import { useHistory } from "react-router-dom";
import { EBDT_BASE } from "../Constants";
import axios from "axios";
import notify, { ERROR } from "../components/alerts/notifier";
import { Link } from "react-router-dom";
import Feather from '../images/Feather.svg';
import CustomButton from "../components/customShared/CustomButton";
import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";
import ERSAlerts from "../components/alerts/ERSAlerts";
import {
  Box,
  CircularProgress,
  Container,
  Toolbar,
  Grid,
  Typography,
  CardMedia,
  AppBar,
  TextField
} from "@material-ui/core/";

const theme = createMuiTheme({});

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
    width: "2.5rem"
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
}));

const SearchResultsPage = ({joint, hull, handleSubmit})=> {
    const classes = useStyles();
    const [jointHullXREFs, setJointHullXREFs] = useState([]);
    const history = useHistory();
    const [errorMessage, setErrorMessage] = useState("");

    // Similar to componentDidMount and componentDidUpdate:
    React.useEffect(() => {
      handleSearch()
    }, []);

    const openXREFHandleSubmit = xref => {
      handleSubmit(xref);
      history.push("/Mobile_ERS/?record=" + xref);
    };

    const handleCustomServiceCall = event => {
      //Event keyCode 13 is for Keyboard ENTER key
      if (event.keyCode === 13) {
        handleSearchInPageButton();
      }
    };

    const validateJointAndHullWildcard = (joint, hull, inPage) => {
      let charsBeforeAsterisk = 0;
      let noOfAsterisks = 0;
      let hullContainsAsterisk = false;

      const jointChars = joint.split("");
      const hullChars = hull.split("");

      let i
      let j
  
      for (i of jointChars){
        console.log(i)
        if(i === "*"){
          noOfAsterisks++
        }
        else if (i !== "*" && noOfAsterisks === 0){
          charsBeforeAsterisk++
        }
      }

      for (j of hullChars){
        if(j === "*"){
          hullContainsAsterisk = true
        }
      }
  
      console.log("NUMBER OF *")
      console.log(noOfAsterisks)
      console.log("CHARS BEFORE *")
      console.log(charsBeforeAsterisk)
  
      if(hullContainsAsterisk){
        if(inPage){
          notify("Wildcard (*) searches are not supported for the 'Hull Number' entry.", ERROR);
        }
        else{
          setErrorMessage("Wildcard (*) searches are not supported for the 'Hull Number' entry.");
        }
        
        return false
      }
      else if(noOfAsterisks>1){
        if(inPage){
          notify("Only one '*' can be used for a wildcard search.", ERROR);
        }
        else{
          setErrorMessage("Only one '*' can be used for a wildcard search.");
        }
        
        return false
      }
      else if(noOfAsterisks===1 && jointChars[jointChars.length-1] != "*"){
        if(inPage){
          notify("When performing a wildcard search, the '*' must be the last character.", ERROR);
        }
        else{
          setErrorMessage("When performing a wildcard search, the '*' must be the last character.");
        }
        
        return false
      }
      else if(noOfAsterisks===1 && charsBeforeAsterisk<2){
        if(inPage){
          notify("At least two characters must be entered before '*' for a wildcard search.", ERROR);
        }
        else{
          setErrorMessage("At least two characters must be entered before '*' for a wildcard search.");
        }
        
        return false
      }
      else{
        return true
      }
    }

    const loadJointHullSearchService = webServiceURL => {
        //Clear out any loaded old records.
        // setJointHullXREFs([]);  // Doesn't seem to work for clearing out the array, use below technique instead.
        jointHullXREFs.length = 0;
    
        const jointHullServiceDXC = EBDT_BASE + webServiceURL;
    
        axios
          .get(jointHullServiceDXC)
          .then(response => {
            console.log("Joint and Hull Advance Search Invoked")
            console.log(response.data.result);
    
            const data = response.data.result;
    
            if (data) {
    
              //console.log(xrefsList)
              setJointHullXREFs([...jointHullXREFs, ...data]);
            } 
            else {
              setErrorMessage("Search returned zero xrefs.")
            }
    
            //const alertMessage = response.data.status.description;
    
            //notify(alertMessage);
          })
          .catch(function(error) {
            notify(error.toString(), ERROR);
            console.log(error);
          });
      };

    const handleSearch = () => {
        console.log(joint)
        console.log(hull)

        //https://ebdtw-dev.ebnet.gdeb.com/rest/ersso/search?hull=231&joint=B77001 PLY
    
        //let joint = document.getElementById("jointEntry").value;
        //let hull = document.getElementById("hullEntry").value;
    
        //let jointString = JSON.stringify(joint);
        //let hullString = JSON.stringify(hull);
        //Trim any potential fat fingered whitespace chars.
        let trimmedJoint = joint ? joint.trim() : "";
        let trimmedHull = hull ? hull.trim() : "";
    
        if (trimmedJoint === "" || trimmedHull === "") {
          notify("Joint Number and Hull Number are both required.", ERROR);
          //history.push("/Mobile_ERS/");
    
        } else {
          let isInputValid = true;
          isInputValid = validateJointAndHullWildcard(trimmedJoint, trimmedHull, false)
          //const url = `/rest/cpj/xref/${hull}/${joint}`;
          if(isInputValid){
            const url = `/rest/ersso/search?hull=${trimmedHull}&joint=${trimmedJoint}`;
            loadJointHullSearchService(url);
            //history.push("/Mobile_ERS/?joint=" + joint + "&hull=" + hull);
          }
        }
      };

      const handleSearchInPageButton = () => {

        //https://ebdtw-dev.ebnet.gdeb.com/rest/ersso/search?hull=231&joint=B77001 PLY
    
        let jointEntry = document.getElementById("jointEntry").value;
        let hullEntry = document.getElementById("hullEntry").value;
    
        //let jointString = JSON.stringify(joint);
        //let hullString = JSON.stringify(hull);
        //Trim any potential fat fingered whitespace chars.
        let trimmedJoint = jointEntry ? jointEntry.trim() : "";
        let trimmedHull = hullEntry ? hullEntry.trim() : "";
    
        if (trimmedJoint === "" || trimmedHull === "") {
          notify("Joint Number and Hull Number are both required.", ERROR);
          //history.push("/Mobile_ERS/");
    
        } else {
          let isInputValid = true;
          isInputValid = validateJointAndHullWildcard(trimmedJoint, trimmedHull, true)
          //const url = `/rest/cpj/xref/${hull}/${joint}`;
          if(isInputValid){
            const url = `/rest/ersso/search?hull=${trimmedHull}&joint=${trimmedJoint}`;
            loadJointHullSearchService(url);
            history.push("/Mobile_ERS/?joint=" + trimmedJoint + "&hull=" + trimmedHull);
          }
        }
      };

    const toolbar = () =>{
      return(
          <Grid>
            <Toolbar className={classes.toolbar} >
            <section >
            <Toolbar>
            <Link to="/Mobile_ERS/">
              <CardMedia className={classes.logo} image={Feather} component="svg" />
            </Link>
            <Typography className={classes.titleStyle} align="left">
              SEARCH RESULTS
            </Typography>
            </Toolbar>
            </section>
            <section className={classes.rightToolbar}>
            <Toolbar>
            <TextField
              autoFocus
              variant="outlined"
              id="jointEntry"
              label="Joint Number"
              inputProps={{ maxLength: 20}}
              onKeyDown={handleCustomServiceCall}
              style={{ marginRight: "16px" }}
            />

            <TextField
              autoFocus
              variant="outlined"
              id="hullEntry"
              label="Hull Number"
              inputProps={{ maxLength: 3 }}
              onKeyDown={handleCustomServiceCall}
              style={{ marginRight: "24px" }}
            />
            <CustomButton text="Search" onClick={handleSearchInPageButton} />
            </Toolbar>
            </section>
            </Toolbar>
          </Grid>
          
      );
    }

    return (
      <div style={{ backgroundColor: "#ecf0f1", height: "100vh" }}>
        <div style={{ backgroundColor: "#ecf0f1" }}>
          <MuiThemeProvider theme={theme}>
          <Container
              display="flex"
              maxWidth={true}
              className={classes.removePadding}
              //style={{ marginRight: "40px" }}
              spacing={1}
            >
            {toolbar()}
            
            {!(jointHullXREFs.length>0) && !errorMessage ?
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
              <JointHullERSListExpanded
                jointHullXREFs={jointHullXREFs}
                openXREFHandleSubmit={openXREFHandleSubmit}
                errorMessage={errorMessage}
              />
            </Grid>

                )
            
            }
            
            </Container>
            <ERSAlerts />
          </MuiThemeProvider>
        </div>
      </div>
    );
};

export default SearchResultsPage;

