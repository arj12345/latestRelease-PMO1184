import { Container, Grid } from "@material-ui/core/";
import AppBar from "@material-ui/core/AppBar";
import Button from "@material-ui/core/Button";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import IconButton from "@material-ui/core/IconButton";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import { fade, makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Toolbar from "@material-ui/core/Toolbar";
import Tooltip from "@material-ui/core/Tooltip";
import Typography from "@material-ui/core/Typography";
import ChevronRightIcon from "@material-ui/icons/ChevronRight";
import EditOutlinedIcon from "@material-ui/icons/EditOutlined";
import axios from "axios";
import React from "react";
import { EBDT_BASE } from "../../Constants";
import { SUCCESS, WARNING, ERROR } from "../alerts/notifier";
import notify from "../alerts/notifier";
import CustomButton from "../customShared/CustomButton";
import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel";
import Select from "@material-ui/core/Select";
import MenuItem from "@material-ui/core/MenuItem";
import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";
import Divider from "@material-ui/core/Divider";
import SignCPJJoint from "./SignCPJJoint";
import FormLabel from "@material-ui/core/FormLabel";
import SignatureRadioButtons from "./SignatureRadioButtons";
import SignDropDown from "./SignDropDown";

const theme = createMuiTheme({});
theme.overrides = {
  MuiOutlinedInput: {
    root: {
      "&$focused $notchedOutline": {
        borderColor: "#3498db !important"
      }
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
  root: {
    flexGrow: 1
  },
  menuButton: {
    marginRight: theme.spacing(2)
  },
  title: {
    flexGrow: 1,
    color: "black"
  },
  appBar: {
    position: "static",
    backgroundColor: "white"
  },
  signButton: {
    flexGrow: 1,
    color: "white",
    marginTop: "10px",
    marginBottom: "10px",
    marginLeft: "25%",
    marginRight: "25%",
    paddingTop: "10px",
    paddingBottom: "10px",
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //fade("#3498db", 0.7)
    }
  },
  textFields: {
    width: "20%"
  },
  commentField: {
    // width: "40%"
    flexWrap: "wrap"
  },
  icon: {
    backgroundColor: "#103859",
    "&:hover": {
      backgroundColor: fade("#103859", 0.8)
    }
  },
  formControl: {
    margin: theme.spacing(1),
    minWidth: 300
  },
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
  cssOutlinedInputRadio: {
    "&$cssCheckedRadio": {
      color: "#3498db !important"
    }
  },
  cssCheckedRadio: {}
}));

export default function SignatureContentCPJ({
  userInfo,
  ebGatherAllData,
  xref,
  xrefSequence,
  processType,
  hull,
  jointNumber,
  handleSubmit,
  openCloseSignDrawer,
  nextJob,
  oqeData
}) {
  const classes = useStyles();
  const [cpjRequiredOQEs, setCPJRequiredOQEs] = React.useState([]);
  const [currentRouting, setCurrentRouting] = React.useState("?");
  const [radioOptions, setRadioOptions] = React.useState("No");
  const [dynamicObjectsArray, setdynamicObjectsArray] = React.useState([]);

  // let [textState, setTextState] = useState("");
  // textStates[name] = textState;
  // setTextStates[name] = setTextState;

  const [open, setOpen] = React.useState(true);
  const [value, setValue] = React.useState("Sign");
  const nextJobTrimmed = nextJob ? nextJob.trim() : null;

  const handleChangeDynamicObjects = event => {
    const dynamicObjectsArrayCopy = { ...dynamicObjectsArray };
    dynamicObjectsArrayCopy[event.target.name] = event.target.value;
    setdynamicObjectsArray(dynamicObjectsArrayCopy);
    console.log(dynamicObjectsArrayCopy);
    //console.log(dropDownValueArray)
  };

  // Similar to componentDidMount and componentDidUpdate:
  React.useEffect(() => {
    getRequiredOQEs();
  }, []);

  const getRequiredOQEs = () => {
    const url = `getOverallData/${xref}`;

    loadWebServiceCall(url);
  };

  const loadWebServiceCall = webServiceURL => {
    const wsURL = "PPLSCPJ/rest/" + webServiceURL;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;
        // console.log(res);
        // console.log(res[0].currentRouting);
        // console.log(res[0].processType);

        //Record was found in overall data table.  We know that only one unique record will exist in this table therefore index 0.
        // Use the returned Process Type and Current Routing to get Required OQEs
        getOQEs(res[0].processType, res[0].currentRouting);

        setCurrentRouting(res[0].currentRouting);
      })
      .catch(function(error) {
        console.log(error);
      });
  };

  const getOQEs = (processType, currentRouting) => {
    // const url = "getOqe/P2/FIT";
    const wsURL = `PPLSCPJ/rest/getOqe/${processType}/${currentRouting}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .get(wsURL, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        console.log(response.data.data);
        setCPJRequiredOQEs(response.data.data);
      })
      .catch(function(error) {
        console.log(error);
      });
  };

  const handleRadioSelection = event => {
    const { name, value } = event.target;

    alert(`Name ${name} Value: ${value}`);

    setRadioOptions(value);

    // this.setState({
    //   [name]: value
    // });
  };

  // handleChange = e => {
  //   const { name, value } = e.target;

  //   this.setState({
  //     [name]: value
  //   });
  // };

  const getOQESignForm = () => {
    return (
      <>
        <Grid item xs={12}>
          <Grid container item xs={12} spacing={1}>
            {cpjRequiredOQEs.map((oqe, index) => (
              <Grid key={index} item xs={12}>
                {oqeFieldMap(oqe, index)}
              </Grid>
            ))}
          </Grid>
        </Grid>
      </>
    );
    // }
  };

  const oqeFieldMap = (oqeRecord, index) => {
    // console.log(oqeRecord);

    //Check the oqe displayType and display accordingly. 5 types currently defined in CPJ
    //  1.  TEXTFIELD (default)
    //  2.  BOOLEAN   - display radio button question with yes/no options.
    //  3.  DROPDOWN  - display question with list of dropdown choices that come from this record.
    //  4.  BOOLEAN_ENTRY - display radio button yes/no option that will then enable/disable a TEXTFIELD ENTRY
    //  5.  BOOLEAN_MULTI_ENTRY - display radio button yes/no option that will then enable/disable multiple TEXTFIELD Entries that are grouped

    let displayOQE = (
      <TextField
        required
        InputLabelProps={{
          classes: {
            root: classes.cssLabel,
            focused: classes.cssFocused
          }
        }}
        InputProps={{
          classes: {
            root: classes.cssOutlinedInput,
            focused: classes.cssFocused,
            notchedOutline: classes.notchedOutline
          }
        }}
        key={index}
        inputProps={{ maxLength: oqeRecord.length }}
        margin="dense"
        id={oqeRecord.oqe}
        label={oqeRecord.oqeDisplayname}
        defaultValue={oqeRecord.value ? oqeRecord.value : ""}
        fullWidth
        variant="outlined"
        // disabled={data.readOnly==='Y' ? true : false}
      />
    );

    // if (oqeRecord.displayType === "TEXTFIELD") {
    //   displayOQE = (
    //     <SignatureTextField
    //       id={oqeRecord.oqe}
    //       title={oqeRecord.oqeDisplayname}
    //       dynamicObjectsArray={dynamicObjectsArray}
    //       handleChangeDynamicObjects={handleChangeDynamicObjects}
    //     />
    //   );
    // }

    if (oqeRecord.displayType === "BOOLEAN") {
      displayOQE = (
        <SignatureRadioButtons
          radioButtons={["Yes", "No"]}
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          required={true}
          dynamicObjectsArray={dynamicObjectsArray}
          handleChangeDynamicObjects={handleChangeDynamicObjects}
        />
      );
    }
    else if (oqeRecord.displayType === "DROPDOWN") {

      displayOQE = (
        <SignDropDown
          id={oqeRecord.oqe}
          title={oqeRecord.oqeDisplayname}
          dropdownList={oqeRecord.dropdownList}
          required={true}
          dynamicObjectsArray={dynamicObjectsArray}
          handleChangeDynamicObjects={handleChangeDynamicObjects}
        />
      );
    }

    return displayOQE;
  };

  const executeSign = () => {
    const cpjSignOQEData = [];

    let specialCondition = "NONE";

    //Show textfield values entered?
    cpjRequiredOQEs.map((oqe, index) => {
      // console.log(oqe.oqe + " : " + document.getElementById(oqe.oqe).value);
      const name = oqe.oqe;

      // let value = document.getElementById(oqe.oqe).value;

      let value = "";

      if (dynamicObjectsArray[name] && (oqe.displayType === "BOOLEAN" || oqe.displayType === "DROPDOWN")) {
        value = dynamicObjectsArray[name];
      } else {
        value = document.getElementById(oqe.oqe).value;
      }

      //If Special Condition field is not empty we need to assign this to stateTransitionCondition if needed.
      // For this case we check that the user selected YES in radio option, if so then set condition.
      if (oqe.additionalRequirements !== null) {
        if (value === "Yes") {
          specialCondition = oqe.additionalRequirements;
        }
      }

      value ? value : (value = " "); //Value cannot be null when inserted into the table.
      // alert(name + " : " + value);

      const oqeRecord = {
        id: {
          name: name,
          signatureId: 0
        },
        counter: index,
        value: value
      };

      cpjSignOQEData.push(oqeRecord);
    });

    const joint = new SignCPJJoint(
      xref,
      xrefSequence,
      "S", //Sign hard coded for now
      currentRouting,
      processType,
      specialCondition,
      // "GRADE==A", //stateTransitionCondition,
      hull,
      jointNumber,
      "Test Comment",
      userInfo,
      cpjSignOQEData,
      handleSubmit
    );
    joint.executeSign();

    openCloseSignDrawer();
  };

  //Gets the proper Textfield based on sign or partial radio selection.
  //Comments are required for Partial Signs but not for Full Signs.
  const getProperComments = value => {
    let requiredProp = null;

    value === "Partial" ? (requiredProp = true) : null;

    return (
      <div>
        <TextField
          multiline={true}
          rows={2}
          InputLabelProps={{
            classes: {
              root: classes.cssLabel,
              focused: classes.cssFocused
            }
          }}
          InputProps={{
            classes: {
              root: classes.cssOutlinedInput,
              focused: classes.cssFocused,
              notchedOutline: classes.notchedOutline
            }
          }}
          //className={classes.commentField}
          required={requiredProp}
          inputProps={{ maxLength: 50 }}
          margin="dense"
          id="comment"
          label="Comment"
          fullWidth
          variant="outlined"
        />
        <Divider style={{ marginTop: "10px", marginBottom: "10px" }} />
      </div>
    );
  };

  return (
    <div className={classes.root}>
      <AppBar className={classes.appBar}>
        <Toolbar>
          <Button className={classes.signButton} onClick={executeSign}>
            <EditOutlinedIcon /> EXECUTE SIGN
          </Button>
          <Tooltip title="Hide">
            <IconButton edge="end" onClick={openCloseSignDrawer}>
              <ChevronRightIcon />
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Container>
        <Typography variant="h6" className={classes.title}>
          Sign for {currentRouting}
        </Typography>
        {getOQESignForm()}
      </Container>
    </div>
  );
}
