import Checkbox from "@material-ui/core/Checkbox";
import { green } from "@material-ui/core/colors";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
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

const WeldProceduresCard = ({
  selected,
  techniqueSheet,
  revision,
  electrode,
  procedure,
  position1,
  position2,
  position3,
  position4,
  position5,
  position6
}) => {
  const handleChangeCheck = name => event => {
    setCheck({ ...state, [name]: event.target.checked });
  };

  const classes = useStyles();

  const initialCheckBoxState = selected === "S" ? true : false;

  const [state, setCheck] = useState({
    weldProcedureSelected: initialCheckBoxState
  });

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
