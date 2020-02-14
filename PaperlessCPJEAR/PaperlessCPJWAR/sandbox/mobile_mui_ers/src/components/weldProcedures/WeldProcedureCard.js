import Checkbox from "@material-ui/core/Checkbox";
import { green } from "@material-ui/core/colors";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import { EBDT_BASE } from "../../Constants";
import axios from "axios";
import React, { useState } from "react";

const GreenCheckbox = withStyles({
  root: {
    color: "#3498DB",
    "&$checked": {
      color: "#3498DB"
    }
  },
  checked: {}
})(props => <Checkbox color="default" {...props} />);

const StyledTableCell = withStyles(theme => ({
  head: {
    // backgroundColor: "#ECF0F1",
    // color: theme.palette.common.blue
  },
  body: {
    fontSize: 14
  }
}))(TableCell);

const StyledTableRow = withStyles(theme => ({
  root: {
    // "&:nth-of-type(odd)": {
      // backgroundColor: theme.palette.background.default
    // }
  }
}))(TableRow);

const useStyles = makeStyles({
  table: {
    minWidth: 700
  }
});


const wpSelectPayload = (selected, wp_prev_sel, techniqueSheet, revision, electrode, procedure, position1, position2, position3, position4, position5, position6, sql_org_valu) => {
  const payload = {
    wp_selected: selected,
    wp_prev_sel: wp_prev_sel,
    wp_tech_sht: techniqueSheet,
    wp_revision: revision,
    wp_consum: electrode,
    wp_proc: procedure,
    wp_pos1: position1,
    wp_pos2: position2,
    wp_pos3: position3,
    wp_pos4: position4,
    wp_pos5: position5,
    wp_pos6: position6,
    sql_org_valu: sql_org_valu,
  };

  return payload;
};

const sendSelectDeselect = (act, xref, selected, wp_prev_sel, techniqueSheet, revision, electrode, procedure, position1, position2, position3, position4, position5, position6, sql_org_valu) => {


  console.log("ACTION:  " + act);
  console.log("XREF->" + xref);

  const postURL = EBDT_BASE + "/rest/ersso/weldprocedure/set/" + xref + "/" + act ;

  axios
    .post(postURL, JSON.stringify(wpSelectPayload(selected, wp_prev_sel, techniqueSheet, revision, electrode, procedure, position1, position2, position3, position4, position5, position6, sql_org_valu)), {
      headers: {
        "Content-Type": "application/json"
      }
    })
    .then(
      response => {
        alert(response.data.status + ":  " + response.data.responseMsg);
        console.log(response);
      },
      error => {
        alert(error);
        console.log(error);
      }
    );
};

const WeldProceduresCard = (props) => {

  const {xref, selected, wp_prev_sel, techniqueSheet, revision, electrode, procedure, position1, position2, position3, position4, position5, position6, sql_org_valu} = props;
  
  const classes = useStyles();
  
  const initialCheckBoxState = (selected === "S" || selected === "M") ? true : false;
  
  const [state, setCheck] = useState({
    weldProcedureSelected: initialCheckBoxState
  });

  const handleChangeCheck = weldProcedureSelected => event => {
    setCheck({ ...state, [weldProcedureSelected]: event.target.checked });

    console.log("CURRENT CHECKBOX STATE state.weldProcedureSelected=" + state.weldProcedureSelected)

    const act = state.weldProcedureSelected ? 'D' : 'S';

    sendSelectDeselect(act, xref, selected, wp_prev_sel, techniqueSheet, revision, electrode, procedure, position1, position2, position3, position4, position5, position6, sql_org_valu);

  };
  
  return (
    <StyledTableRow>
      <StyledTableCell align="left">
        <FormControlLabel
          control={
            <GreenCheckbox
              checked={state.weldProcedureSelected}
              onChange={handleChangeCheck("weldProcedureSelected")}
              value="weldProcedureSelected"
            />
          }
        />
      </StyledTableCell>
      <StyledTableCell align="left">{selected}</StyledTableCell>
      <StyledTableCell align="left">{techniqueSheet}</StyledTableCell>
      <StyledTableCell align="left">{revision}</StyledTableCell>
      <StyledTableCell align="left">{electrode}</StyledTableCell>
      <StyledTableCell align="left">{procedure}</StyledTableCell>
      <StyledTableCell align="left">{position1}</StyledTableCell>
      <StyledTableCell align="left">{position2}</StyledTableCell>
      <StyledTableCell align="left">{position3}</StyledTableCell>
      <StyledTableCell align="left">{position4}</StyledTableCell>
      <StyledTableCell align="left">{position5}</StyledTableCell>
      <StyledTableCell align="left">{position6}</StyledTableCell>
    </StyledTableRow>
  );
};

export default WeldProceduresCard;
