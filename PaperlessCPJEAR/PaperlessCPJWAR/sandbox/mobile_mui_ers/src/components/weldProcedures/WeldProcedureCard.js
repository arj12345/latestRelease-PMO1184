import { CircularProgress } from "@material-ui/core/";
import Checkbox from "@material-ui/core/Checkbox";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import Switch from "@material-ui/core/Switch";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import axios from "axios";
import React, { useState } from "react";
import { EBDT_BASE } from "../../Constants";
import CustomAlert from "../customShared/CustomAlert";
import {SUCCESS, WARNING, ERROR} from "../alerts/notifier";
import notify from "../alerts/notifier";

const ErrorType = "ERROR";

const CheckBox = withStyles({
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

const wpSelectPayload = (
  selected,
  wp_prev_sel,
  techniqueSheet,
  revision,
  electrode,
  procedure,
  position1,
  position2,
  position3,
  position4,
  position5,
  position6,
  sql_org_valu
) => {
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
    sql_org_valu: sql_org_valu
  };

  return payload;
};

const sendSelectDeselect = (
  setACT,
  setCheck,
  setLoadingAction,
  setShowAlert,
  setStatus,
  setMessage,
  action,
  xref,
  act,
  wp_prev_sel,
  techniqueSheet,
  revision,
  electrode,
  procedure,
  position1,
  position2,
  position3,
  position4,
  position5,
  position6,
  sql_org_valu,
  selectPreviousState,
  setLoadingState
) => {
  const postURL =
    EBDT_BASE + "/rest/ersso/weldprocedure/set/" + xref + "/" + action;

  axios
    .post(
      postURL,
      JSON.stringify(
        wpSelectPayload(
          act,
          wp_prev_sel,
          techniqueSheet,
          revision,
          electrode,
          procedure,
          position1,
          position2,
          position3,
          position4,
          position5,
          position6,
          sql_org_valu
        )
      ),
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    )
    .then(
      response => {
        console.log(response);
        // alert(response.data.status + ":  " + response.data.responseMsg);

        if (response.data.status.toUpperCase() == "SUCCESS") {
          // setLoadingState(false)
          act == "M" ? setACT("X") : act;
          act == "X" ? setACT("M") : act;
          setLoadingAction(false);

          setStatus(response.data.status);
          // setMessage(response.data.responseMsg);
          // setShowAlert(true);
          notify(response.data.responseMsg, SUCCESS);

        } else {
          //If post failed set it back to the previous state it was at.
          setCheck({ weldProcedureSelected: selectPreviousState });
          setLoadingAction(false);

          // setStatus(ErrorType)  //Explicitely set status to ERROR in order for custom alert to render properly
          // setMessage(response.data.responseMsg);

          notify(response.data.responseMsg, ERROR);


          // setShowAlert(true);
        }
      },
      error => {
        // setStatus(ErrorType)  //Explicitely set status to ERROR in order for custom alert to render properly
        // setMessage(error);
        // setShowAlert(true);
        //If post failed set it back to the previous state it was at.
        setCheck({ weldProcedureSelected: selectPreviousState });
        notify(error.toString(), ERROR);


        setLoadingAction(false);
      }
    );
};

const WeldProceduresCard = props => {
  const {
    xref,
    selected,
    wp_prev_sel,
    techniqueSheet,
    revision,
    electrode,
    procedure,
    position1,
    position2,
    position3,
    position4,
    position5,
    position6,
    sql_org_valu,
    activateSelect
  } = props;

  const classes = useStyles();

  //Upon Component Mounting initialize the Select Checkbox to the correct state from selected value of response.
  const initialCheckBoxState =
    selected === "S" || selected === "M" ? true : false;

  const [state, setCheck] = useState({
    weldProcedureSelected: initialCheckBoxState
  });

  const [act, setACT] = useState(selected);

  const [loadingAction, setLoadingAction] = useState(false);

  const [showAlert, setShowAlert] = useState(false);

  const [alertStatus, setStatus] = useState(null);
  const [alertMessage, setMessage] = useState(null);

  const handleSelectAction = weldProcedureSelected => event => {
    setLoadingAction(true);

    setCheck({ ...state, [weldProcedureSelected]: event.target.checked });

    const selectPreviousState = state.weldProcedureSelected;

    //The only 2 allowed web service actions for the Weld Procedures.  S = Select, D = DeSelect
    const action = state.weldProcedureSelected ? "D" : "S";

    sendSelectDeselect(
      setACT,
      setCheck,
      setLoadingAction,
      setShowAlert,
      setStatus,
      setMessage,
      action,
      xref,
      act,
      wp_prev_sel,
      techniqueSheet,
      revision,
      electrode,
      procedure,
      position1,
      position2,
      position3,
      position4,
      position5,
      position6,
      act,
      selectPreviousState
    );
  };

  return (
    <>
      {/* {showAlert ? (
        <CustomAlert alertStatus={alertStatus} alertMessage={alertMessage} />
      ) : null} */}

      <StyledTableRow>
        {loadingAction ? (
          <StyledTableCell align="left">
            <CircularProgress color="secondary" />
          </StyledTableCell>
        ) : (
          <>
            {activateSelect ? (
              <StyledTableCell align="left">
                <FormControlLabel
                  control={
                    <Switch
                      checked={state.weldProcedureSelected}
                      onChange={handleSelectAction("weldProcedureSelected")}
                      color="primary"
                      value="weldProcedureSelected"
                    />
                  }
                />
              </StyledTableCell>
            ) : null}
          </>
        )}

        <StyledTableCell align="left">{act}</StyledTableCell>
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
    </>
  );
};

export default WeldProceduresCard;
