import { Alert, CircularProgress, Grid, TextField, Typography, styled } from "@mui/material";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import * as React from 'react';
import { useDispatch, useSelector } from "react-redux";
import { DrawerProps } from "./DrawerProps";
import { DispatchType, RootState } from "../../../../redux/store";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { useState, useRef, useEffect } from "react";
import { PutCpjRoutingParameters, PostCpjRoutingParameters, PrintCpjCardParameters } from "../../../../model/ers/Ers";
import { selectErsDetails, selectErsInfo } from "../../../../redux/selectors";
import { selectCPJSignatures, selectCutChitSignatures, selectReworkSignatures } from "../../../../redux/selectors/internal/signatures";
import { putCpjRouting, getERSDetails, getERSInfo, getCutChitSignatures, printCpjCard, postCpjRouting } from "../../../../redux/actions";
import { AlertDialog } from "@d604/origin-ui";
import getProcessType from "../../../../utils/ers";
import { executeOption, reportAndReject } from "../../../../redux/common";

const TexfieldWrapper = styled(TextField)(({ theme }) => ({
  width: '100%'
}));

type Anchor = 'top' | 'left' | 'bottom' | 'right';

type Event = React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>

export function CutChitDrawer({ ersDetails, open, setIsCutChitDrawerOpen }: DrawerProps) {

  const dispatch: DispatchType = useDispatch();

  let { xref } = useParams();
  const processType = getProcessType(ersDetails);
  const [process, setProcessChange] = React.useState('');
  const [deficiency, setDeficiency] = React.useState('');
  const [prevRoutings, setPrevRoutings] = React.useState<any>([]);
  const [cutChitSuccessMessage, setCutChitSuccessMessage] = useState<string>('');
  const [cutChitErrorMessage, setCutChitErrorMessage] = useState<string>('');
  // const [error, setError] = useState<string>('');


  const prevRoutingsR = useRef<any>([])
  const cutOpenRouting = useRef<string>('NOT ISSUED')

  const [error, setError] = useState<string>('');

  const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, xref || ""))
  const cpjSignatures = useSelector((state: RootState) => selectCPJSignatures(state, xref || ""))
  const cutChitSignatures = useSelector((state: RootState) => selectCutChitSignatures(state, xref || "", ersDetails.sequence || "", processType || ""))

  const getUpdatedSequence = (seq : string) => {

    const nextSequenceI = parseInt(seq) + 1;
  
    const updatedSeq = nextSequenceI < 10 ? `0${nextSequenceI.toString()}` : nextSequenceI.toString();
  
    return updatedSeq;
  }

  // Example JSON: Cut Chit
  // {
  // 	"xref": "9BPWJ",
  // 	"seq": "29",
  // 	"dialog_work_order": "",
  // 	"event_code": "CC",
  // 	"cause_code": "A",
  // 	"reason_code":"1",
  // 	"reason_and_cause":"1A DESIGN ACCESS",
  // 	"change_reason":"user entered up to 44",
  // "routing": [ 	
  // { "operation":"Operation1", "status":"PREV" } ,	 
  // { "operation":"Operation2", "status": "KICK"  } 
  // 	]
  // }
  const sequence = ersDetails.sequence;
  const routings = ersDetails.routings;

  const openFirstRouting = ersDetails?.routings?.[0].operation || ""

  const DEFAULT_CC_NEXTJOB: PostCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    cpj_status: "NOT ISSUED",
    next_job: "REFIT"
  }

  const DEFAULT_CC_UPDATE_WELD_PROCEDURES: PrintCpjCardParameters = {
    xref: ersDetails.xref,
    seq: getUpdatedSequence(ersDetails.sequence),
    action: "W"
  }

  const DEFAULT_CUTCHIT: PutCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: ersDetails.sequence,
    dialog_work_order: "",
    event_code: "CC",
    cause_code: "",
    reason_code: "",
    reason_and_cause: "",
    change_reason: "",
    routing: [{ operation: openFirstRouting, status: "OPEN" }]  //Default if nothing gets PREV'd.  CC will deprogress and open up this first routing
  }

  const [cutChit, setCutChit] = useState<PutCpjRoutingParameters>(DEFAULT_CUTCHIT);
  const [nextJob, setNextJob] = useState<PostCpjRoutingParameters>(DEFAULT_CC_NEXTJOB);
  const [updateWP, setUpdateWP] = useState<PrintCpjCardParameters>(DEFAULT_CC_UPDATE_WELD_PROCEDURES);
  const isLoading = false;
  const isDisabled = !process || !deficiency || !cutChit.change_reason;

  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: true,
  });

  useEffect(() => {
    (async () => {
      if (xref) {
        try {
          await dispatch(getCutChitSignatures({ cancelTokenSource: null }, xref.toUpperCase(), sequence, processType));

        } catch (error) {

        }
      }
    })()
  }, [])

  // //DXC Cut Service 
  // await this.runCutDXCService();

  // //DXC Set nextJob and CPJStatus Service
  // await this.runNextJobCPJStatusDXCService();

  // //DXC Update Weld Procedures if Prev'ing signatures
  // await this.runUpdateWeldProcedures();

  // //EB CPJ Cut Service
  // await this.executeCPJCutChit();

  // // if the user prev'd everything to the point where we are setting the xref to sold, do the final signoff on the new sequence
  // if (this.notIssuedOrNewRouting === "COMPLETE" || this.notIssuedOrNewRouting === "FILE RT FILM PACKS") {
  //   this.finalOQESignoff_DXCS(this.updatedSequence, this.cutChitRouting);
  // }



  const getFirstCharacterCode = (completeString: string) => {
    return completeString ? completeString.substring(0, 1).trim() : "";
  };

  const combineReasonAndCause = (process: string, deficiency: string) => {
    //Both process and deficiency codes and descriptions are broken out by "-", split and trim using this as delimitter.
    //Codes and Descriptions should never be null or empty if dropdown list is properly formatted.
    const processSplit = process.split("-");
    const deficiencySplit = deficiency.split("-");

    return `${processSplit[0]?.trim()}${deficiencySplit[0]?.trim()} ${processSplit[1]?.trim()} ${deficiencySplit[1]?.trim()}`;
  };

  const handleProcessChange = (event: SelectChangeEvent) => {
    setProcessChange(event.target.value);
    const reasonCauseCombined = combineReasonAndCause(event.target.value, deficiency)
    setCutChit({ ...cutChit, cause_code: getFirstCharacterCode(event.target.value), reason_and_cause: reasonCauseCombined })
  };

  const handleDeficiencyChange = (event: SelectChangeEvent) => {
    setDeficiency(event.target.value);
    const reasonCauseCombined = combineReasonAndCause(process, event.target.value)
    setCutChit({ ...cutChit, reason_code: getFirstCharacterCode(event.target.value), reason_and_cause: reasonCauseCombined })
  };

  function handleCutChitChangeCB(e: any, routings: any, routing: any, cutChitSignatures: any) {

    const selectedOperation = routing.operation;

    const desktopRoutingsUpdated = routings.map(({ operation, status, index }: any) => {

      let newStatus = (status === "O") ? "OPEN" : status;

      if (selectedOperation === operation) {
        newStatus = e.currentTarget.checked ? "PREV" : "OPEN";
      }
      return JSON.parse(`{"operation": "${operation}", "status": "${newStatus}"}`)
    })

    const desktopRoutingsCleaned = desktopRoutingsUpdated.filter(Boolean)
    const openRoutings = desktopRoutingsCleaned.filter(({ status }: any) => (status === "OPEN"))
    cutOpenRouting.current = openRoutings[0].operation
    setCutChit({ ...cutChit, routing: desktopRoutingsCleaned })
  }

  function handleCutChitChangeCB2(e: any, routings: any, routing: any, cutChitSignatures: any) {
    debugger
    const selectedOperation = routing.operation;

    const desktopRoutingsUpdated = routings.map(({ operation, status, index }: any) => {

      let newStatus = (status === "O") ? "OPEN" : status;

      if (selectedOperation === operation) {
        newStatus = e.currentTarget.checked ? "PREV" : "OPEN";
      }
      return JSON.parse(`{"operation": "${operation}", "status": "${newStatus}"}`)
    })

    const desktopRoutingsCleaned = desktopRoutingsUpdated.filter(Boolean)
    const openRoutings = desktopRoutingsCleaned.filter(({ status }: any) => (status === "OPEN"))
    cutOpenRouting.current = openRoutings[0].operation
    setCutChit({ ...cutChit, routing: desktopRoutingsCleaned })
  }

  function handleCutChitChange(updateCutChit: PutCpjRoutingParameters) {
    setCutChit(updateCutChit);
  }

  function handleCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
    if (reason !== 'backdropClick') {
      setIsCutChitDrawerOpen(false)
      setCutChit(DEFAULT_CUTCHIT);
      setProcessChange('')
      setDeficiency('')
      setPrevRoutings([])
      prevRoutingsR.current.pop()
    }
  }

  function handleCutChitSubmit() {
    debugger
    processType === "Other" ? handleCutChitSubmitStructural() : handleCutChitSubmitNotStructural()
  }

  function handleCutChitSubmitStructural() {
    console.log(cutChit);
    console.log(cutChitSignatures);
    // console.log(ersDetails);

    dispatch(putCpjRouting({ cancelTokenSource: null, forceRefresh: true }, cutChit))
      .then(data => {
        debugger
        if (data.status.status === "Failed") {
          setCutChitErrorMessage(data.status.description);
          // handleCancelClick();
        }
        else {
          setCutChitSuccessMessage(
            `Your Cut Chit has been submitted successfully. This record will deprogress to Sequence ${parseInt(ersDetails.sequence) + 1} with the next active Routing set to ${cutOpenRouting.current}.`)
          handleCancelClick();
        }
      })
      .catch(error => {
        const errorMessage = error?.response?.data?.responseMsg || error?.message || "Failed to Cut Chit!";
        setError(errorMessage);
        setCutChitErrorMessage(errorMessage);
        console.log(error)
      })
  }

  function handleCutChitSubmitNotStructural() {
    console.log(cutChit);
    console.log(cutChitSignatures);

    (async()=> {
      if(xref) {
        try {

          debugger
          await dispatch(putCpjRouting({ cancelTokenSource: null, forceRefresh: true }, cutChit))
          await dispatch(postCpjRouting({ cancelTokenSource: null, forceRefresh: true }, nextJob))
          await dispatch(printCpjCard({ cancelTokenSource: null, forceRefresh: true }, updateWP))
          // console.log(ersDetails);
          debugger
        } catch (error) {
          // executeOption('onError', userOptions, error);
          throw error
        }
      }
  })()

  }

  function handleOnSuccessClose() {
    setCutChitSuccessMessage('')

    try {
      dispatch(getERSDetails({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
      dispatch(getERSInfo({ cancelTokenSource: null, forceRefresh: true }, xref?.toUpperCase() || ""));
    } catch (error) {
    }

    // setAddProcedureOpen(false);
    // handleUpdateListClick();
  }

  const toggleDrawer =
    (anchor: Anchor, open: boolean) =>
      (event: React.KeyboardEvent | React.MouseEvent) => {
        if (
          event.type === 'keydown' &&
          ((event as React.KeyboardEvent).key === 'Tab' ||
            (event as React.KeyboardEvent).key === 'Shift')
        ) {
          return;
        }

        setState({ ...state, [anchor]: open });
      };

  const nonDesktopRoutings = (cutChitSignatures: any) => (
    cutChitSignatures?.data?.map((routing: any, index: number) => {

      const checkBoxLabel = `${routing.signature.routingType} (${routing.signature.signType})`
      if (routing.signature.signType === "S")
        return <FormControlLabel control={<Checkbox onChange={(e: Event) => handleCutChitChangeCB2(e, routings, routing, cutChitSignatures)}

        />} label={checkBoxLabel} />
    })
  )

  const desktopRoutings = (routings: any) => (
    routings?.map((routing: any, index: number) => {
      if (routing.status === "S")
        return <FormControlLabel control={<Checkbox onChange={(e: Event) => handleCutChitChangeCB(e, routings, routing, cutChitSignatures)}
        />} label={routing.operation} />
    })
  )

  const list = (anchor: Anchor) => (
    <Box
      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 600 }}
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <Grid
        container
        sx={{ marginLeft: '2rem', marginTop: '.25rem' }}
        columnSpacing={2}
        rowSpacing={2}
        direction="column"
        justifyContent="flex-start"
        alignItems="flex-start"
      >
        {/* <Grid item md ={6} xs ={12}></Grid> */}
        <Typography variant="h3" color={'black'}>Cut Chit</Typography>
        <Alert severity={'info'} >
          Please review ERS comments, Tech-Pub-278 and Weld Procedures before submitting this Cut Chit.
        </Alert>
        <Typography variant="h5" color={'black'}>Sequence {sequence}</Typography>
        <Typography variant="caption" color={'textSecondary'}>* Indicates required fields</Typography>
        <div style={{ flex: '1 0 0' }} />

        <FormControl sx={{ m: 1, minWidth: 250 }}>
          <InputLabel id="processCodeDescription">Process *</InputLabel>
          <Select
            labelId="processCodeDescription"
            id="processCodeDescription"
            value={process}
            onChange={handleProcessChange}
            autoWidth
            label="Process"
          >
            <MenuItem value="">
              {/* <em>None</em> */}
            </MenuItem>
            <MenuItem value={"1 - DESIGN"}>1 - DESIGN</MenuItem>
            <MenuItem value={"2 - PLANNING"}>2 - PLANNING</MenuItem>
            <MenuItem value={"3 - MATERIAL"}>3 - MATERIAL</MenuItem>
            <MenuItem value={"4 - MACHINING"}>4 - MACHINING</MenuItem>
            <MenuItem value={"5 - WELD"}>5 - WELD</MenuItem>
            <MenuItem value={"6 - RECORD ENTRY ERROR"}>6 - RECORD ENTRY ERROR</MenuItem>
            <MenuItem value={"7 - FABRICATION ERROR"}>7 - FABRICATION ERROR</MenuItem>
            <MenuItem value={"8 - INSTALLATION ERROR"}>8 - INSTALLATION ERROR</MenuItem>
            <MenuItem value={"9 - OTHER"}>9 - OTHER</MenuItem>
          </Select>
        </FormControl>

        <FormControl sx={{ m: 1, minWidth: 250 }}>
          <InputLabel id="deficiencyDropDownList">Deficiency *</InputLabel>
          <Select
            labelId="deficiencyDropDownList"
            id="deficiencyDropDownList"
            value={deficiency}
            onChange={handleDeficiencyChange}
            autoWidth
            label="Deficiency"
          >
            <MenuItem value="">
              {/* <em>None</em> */}
            </MenuItem>
            <MenuItem value={"A - ACCESS"}>A - ACCESS</MenuItem>
            <MenuItem value={"B - OFF LOCATION"}>B - OFF LOCATION</MenuItem>
            <MenuItem value={"C - ORIENTATION"}>C - ORIENTATION</MenuItem>
            <MenuItem value={"D - FAIRNESS/ALIGNMENT"}>D - FAIRNESS/ALIGNMENT</MenuItem>
            <MenuItem value={"E- CLEARANCE"}>E- CLEARANCE</MenuItem>
            <MenuItem value={"F - SEQUENCE"}>F - SEQUENCE</MenuItem>
            <MenuItem value={"G - DISTORTION"}>G - DISTORTION</MenuItem>
            <MenuItem value={"H - SIZE"}>H - SIZE</MenuItem>
            <MenuItem value={"I - TOLERANCE"}>I - TOLERANCE</MenuItem>
            <MenuItem value={"J - VIOLATE SOLD NDT"}>J - VIOLATE SOLD NDT</MenuItem>
            <MenuItem value={"K - TEST FAILURE"}>K - TEST FAILURE</MenuItem>
            <MenuItem value={"L - LOST, M - DAMAGED"}>L - LOST, M - DAMAGED</MenuItem>
            <MenuItem value={"N - VENDOR/GFE"}>N - VENDOR/GFE</MenuItem>
            <MenuItem value={"O - OTHER"}>O - OTHER</MenuItem>
          </Select>
        </FormControl>

        <Typography variant="h5" color={'black'}>What's the reason for this Cut Chit? *</Typography>
        <TexfieldWrapper
          variant="filled"
          inputProps={{ maxLength: 44 }}
          value={cutChit.change_reason}
          onChange={(e: Event) => handleCutChitChange({ ...cutChit, change_reason: e.target.value })}

          helperText='44 character max'
          required
          label='Reason for Change' />
        <Typography variant="h5" color={'black'}>Do any of the following Signatures need to be PREV'ed?</Typography>
        <Divider />
        <FormGroup>
          {desktopRoutings(routings)}
          {nonDesktopRoutings(cutChitSignatures)}
        </FormGroup>
        <Button onClick={handleCancelClick} disabled={isLoading}>Cancel</Button>
        <Button startIcon={isLoading ? <CircularProgress size={25} /> : undefined} onClick={handleCutChitSubmit} disabled={isLoading || isDisabled}>Submit</Button>
      </Grid>
    </Box>
  );

  return (
    <>
      <AlertDialog
        variant="error"
        title="Error!"
        message={cutChitErrorMessage}
        open={!!cutChitErrorMessage}
        onClose={() => setCutChitErrorMessage('')} />
      <AlertDialog
        variant="success"
        title="Success!"
        message={cutChitSuccessMessage}
        open={!!cutChitSuccessMessage}
        onClose={handleOnSuccessClose} />
      <Drawer
        sx={{
          "& .MuiBackdrop-root": {
            backdropFilter: "none",
            backgroundColor: "unset"
          },
        }}
        PaperProps={{
          sx: {
            overflowX: 'hidden',
            width: '20rem'
          }
        }}

        anchor={'right'}
        open={open}
        onClose={toggleDrawer('right', false)}
      >
        {list('right')}
      </Drawer>
    </>
  );
}
