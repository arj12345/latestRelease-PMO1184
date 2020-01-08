import IconButton from "@material-ui/core/IconButton";
import InputBase from "@material-ui/core/InputBase";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import SearchIcon from "@material-ui/icons/Search";
import { withStyles } from "@material-ui/styles";
import axios from "axios";
import React, { Component } from "react";
import XREFInfoPage from "../pages/XREFInfoPage";

const useStyles = makeStyles(theme => ({
  root: {
    paddingTop: "800px",
    // padding: "500px 4px",
    display: "flex",
    background: "green",
    alignItems: "center"
    // width: 200,

    // borderRadius: 3,
    // border: 3,
    // color: "#660066",
    // textAlign: "center",
    // height: 25,
    // width: 175,
    // paddingTop: "15px",
    // // paddingLeft: "25px",
    // paddingBottom: "5px",
    // boxShadow: "0 3px 5px 2px rgba(169, 169, 169, .3)"
  },
  input: {
    // width: "500px",
    marginLeft: theme.spacing(1),
    flex: 1
  },
  iconButton: {
    padding: 10
  },
  divider: {
    height: 28,
    margin: 4
  }
}));

class XREF extends Component {
  constructor(props) {
    super(props);
    this.state = {
      xref: "",
      sequence: "",
      hull: "",
      drawing: "",
      drawingRev: "",
      jointNumber: "",
      nextJob: "",
      
      leadTrade: "",
      workOrder: "",
      parentPart: "",
      systemType: "",
      quantity: "",
      jointDesignation: "",
      weldSpec: "",
      secondaryId: "",
      secIdPadExt: "",
      nqcnon: "",
      subSafe: "",
      dsssoc: "",
      part1: "",
      part2: "",
      part3: "",
      ic1:"",
      ic2:"",
      
      er1:"",
      er2:"",
      er3:"",
      er4:"",

      fr1:"",
      fr2:"",
      loc:"",
      sheet:"",
      zone:"",

      fillet1:"",
      fillet2:"",
      grindFlush: "",
      vtroot: "",
      vtfinal: "",
      mtroot:"",
      mtfinal:"",
      mtdelay:"",
      fiveXroot:"",
      fiveXfinal:"",
      ptroot:"",
      ptfinal:"",
      ut:"",
      rt:"",
      jsiRemarks1: "",
      jsiRemarks2: "",
      jsiRemarks3: "",
      additionalReq: "",

      responseCode: "Unknown"
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.fetchMyInfo = this.fetchMyInfo.bind(this);
  }


//   {"header":"Sheet","data":"sheet","hideIfEmpty":true},
//   {"header":"Zone","data":"zone","hideIfEmpty":true},

//   {"header":"Fillet 1","data":"fillet","hideIfEmpty":true},
//   {"header":"Fillet 2","data":"fillet2","hideIfEmpty":true},

//   {"header":"Grind Flush","data":"grindFlush","hideIfEmpty":true},
//   {"header":"VT Root","data":"vtroot","hideIfEmpty":true},
//   {"header":"VT Final","data":"vtfinal","hideIfEmpty":true},

//   {"header":"MT Root","data":"mtroot","hideIfEmpty":true},
//   {"header":"MT Final","data":"mtfinal","hideIfEmpty":true},
//   {"header":"MT Delay","data":"mtdelay","hideIfEmpty":true},
//   {"header":"5X","data":"fiveXroot","hideIfEmpty":true},
//   {"header":"5X Final","data":"fiveXfinal","hideIfEmpty":true},
//   {"header":"PT Root","data":"ptroot","hideIfEmpty":true},
//   {"header":"PT Final","data":"ptfinal","hideIfEmpty":true},



  setXREFData = jsonData200 => {
    // console.log(jsonData200);

    this.setState({ xref: jsonData200.xref });
    this.setState({ sequence: jsonData200.sequence });
    this.setState({ jointNumber: jsonData200.jointNum });
    this.setState({ hull: jsonData200.hull });
    this.setState({ drawing: jsonData200.drawing });
    this.setState({ drawingRev: jsonData200.rev });
    this.setState({ nextJob: jsonData200.nextJob });
    this.setState({ weldSpec: jsonData200.Info.weldSpec });
    this.setState({ leadTrade: jsonData200.Info.leadTrade });
    this.setState({ parentPart: jsonData200.Info.parentPart });
    this.setState({ systemType: jsonData200.Info.systemType });
    this.setState({ quantity: jsonData200.Info.quantity });
    this.setState({ jointDesignation: jsonData200.Info.jointDesignation });
    this.setState({ nqcnon: jsonData200.Info.nqcnon });
    this.setState({ subSafe: jsonData200.Info.subSafe });
    this.setState({ workOrder: jsonData200.Info.order });
    this.setState({ part1: jsonData200.Info.part1 });
    this.setState({ part2: jsonData200.Info.part2 });
    this.setState({ part3: jsonData200.Info.part3 });

    this.setState({ dsssoc: jsonData200.Info.dsssoc });
    this.setState({ ic1: jsonData200.Info.ic1 });
    this.setState({ er1: jsonData200.Info.er1 });
    this.setState({ fr1: jsonData200.Info.fr1 });
    this.setState({ fr2: jsonData200.Info.fr2 });
    this.setState({ loc: jsonData200.Info.loc });

    this.setState({ sheet: jsonData200.Info.sheet });
    this.setState({ zone: jsonData200.Info.zone });
    this.setState({ fillet1: jsonData200.Info.fillet });
    this.setState({ fillet2: jsonData200.Info.fillet2 });
    this.setState({ grindFlush: jsonData200.Info.grindFlush });
    
    
    this.setState({ rt: jsonData200.Info.rt });
    this.setState({ ut: jsonData200.Info.ut });
    this.setState({ jsiRemarks1: jsonData200.Info.jsiRemarks1 });
    this.setState({ jsiRemarks2: jsonData200.Info.jsiRemarks2 });
    this.setState({ jsiRemarks3: jsonData200.Info.jsiRemarks3 });
    this.setState({ additionalReq: jsonData200.Info.additionalReq });

    if (jsonData200.weldProcs != null) {
      const weldProcSize = jsonData200.weldProcs.length;

      let weldProcedures = "";

      if (weldProcSize > 0) {
        for (var i = 0; i < weldProcSize; i++) {
          weldProcedures = weldProcedures + jsonData200.weldProcs[i].wp_consum;
        }
      }
    }
  };

  fetchMyInfo(getRoutingPath) {
    let self = this;

    axios
      .get(getRoutingPath)
      .then(function(response) {
        self.setXREFData(response.data);
        self.setState({ responseCode: response.status });
      })
      .catch(function(error) {
        // console.log(error);
        self.setState({ responseCode: error });
      });
  }

  handleChange(event) {
    this.setState({ xref: event.target.value });
    // console.log(event.target.value);
  }

  handleSubmit(event) {
    const getRoutingPath = "/rest/ersso/" + this.state.xref;

    this.fetchMyInfo(getRoutingPath);
    event.preventDefault();
  }

  render() {
    const { classes } = this.props;

    return (
      <React.Fragment>
        <Paper elevation={1} component="form" className={classes.root}>
          <InputBase
            className={classes.input}
            placeholder=" Search XREF"
            inputProps={{ "aria-label": "Search XREF" }}
            defaultValue={this.state.xref}
            onChange={this.handleChange}
          />
          <IconButton
            type="submit"
            onClick={this.handleSubmit}
            className={classes.iconButton}
            aria-label="search"
          >
            <SearchIcon />
          </IconButton>
          <XREFInfoPage propsData={this.state} />
        </Paper>
      </React.Fragment>
    );
  }
}

// XREF.propTypes = {
//   classes: PropTypes.object.isRequired
// };

export default withStyles(useStyles)(XREF);
