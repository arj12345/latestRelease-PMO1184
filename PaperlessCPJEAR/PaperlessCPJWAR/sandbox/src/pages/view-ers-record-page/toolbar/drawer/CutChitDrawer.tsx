import { Alert, Divider, AppBar, CircularProgress, Grid, IconButton, TextField, Toolbar, Tooltip, Typography, alpha, styled, Paper, useTheme, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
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
import { selectErsDetails, selectErsInfo, selectMyInfo, selectProcessData } from "../../../../redux/selectors";
import { selectCPJSignatures, selectCutChitSignatures, selectReworkSignatures } from "../../../../redux/selectors/internal/signatures";
import { putCpjRouting, getERSDetails, getERSInfo, getCutChitSignatures, printCpjCard, postCpjRouting, postCPJCutChit } from "../../../../redux/actions";
import { AlertDialog } from "@d604/origin-ui";
import getProcessType from "../../../../utils/ers";
import { executeOption, reportAndReject } from "../../../../redux/common";
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import CloseIcon from '@mui/icons-material/Close';
import { PushPinOutlined } from "@mui/icons-material";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { CutChitRequestParams } from "../../../../model/internal/Miscellaneous";
import { oneAURecord } from "../../../../utils/adminCERUtils";
import { UserState } from "../../../../model";

const TexfieldWrapper = styled(TextField)(({ theme }) => ({
  width: '100%'
}));

const AppBarStyled = styled(AppBar)(({ theme }) => ({
  backdropFilter: "blur(.375rem)",
  backgroundColor: alpha(theme.palette.background.paper, .8)
})) as typeof AppBar

type Anchor = 'top' | 'left' | 'bottom' | 'right';

type Event = React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>

function CutChitReview({ open, onClose, handleCutChitSubmit, xref }: any) {

  function handleCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
    if (reason !== 'backdropClick') {
      onClose();
    }
  }
  function handleAddClick() {
  }

  return <Dialog fullWidth maxWidth='sm' onClose={handleCancelClick} open={open}>
    <DialogTitle>Submit Cut Chit?</DialogTitle>
    <DialogContent>
      <Typography paragraph variant="body2" textAlign="left" style={{ marginTop: "1rem" }} >This will deprogress the record to the next sequence and Prev the following signatures.</Typography>
    </DialogContent>
    <DialogActions sx={{ paddingLeft: '24px', paddingRight: '24px' }}>
      <Button onClick={handleCancelClick}>Cancel</Button>
      <Button onClick={handleCutChitSubmit} >Submit</Button>
    </DialogActions>
  </Dialog>

}

export function CutChitDrawer({ ersDetails, open, setIsCutChitDrawerOpen }: DrawerProps) {

  const dispatch: DispatchType = useDispatch();
  const drawerWidth = "20rem";
  const theme = useTheme()
  const mode = theme.palette.mode;
  const greyColor = mode === "light" ? 200 : 900

  const [cutChitReviewOpen, setCutChitReviewOpen] = useState(false);

  let { xref } = useParams();
  const processType = getProcessType(ersDetails);
  const [process, setProcessChange] = React.useState('');
  const [deficiency, setDeficiency] = React.useState('');
  const [prevRoutings, setPrevRoutings] = React.useState<any>([]);
  const [cutChitSuccessMessage, setCutChitSuccessMessage] = useState<string>('');
  const [cutChitErrorMessage, setCutChitErrorMessage] = useState<string>('');
  const prevRoutingsCPJ = useRef<any>([])
  const cutOpenRouting = useRef<string>('NOT ISSUED')

  const [error, setError] = useState<string>('');

  const userInfo = useSelector((state: RootState) => selectMyInfo(state)).data
  const ersInfo = useSelector((state: RootState) => selectErsInfo(state, xref || ""))?.data
  const overallData = useSelector((state: RootState) => selectProcessData(state, xref || "", ersDetails.sequence || "", processType || ""))?.data

  const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, xref || ""))
  const cpjSignatures = useSelector((state: RootState) => selectCPJSignatures(state, xref || ""))
  const cutChitSignatures = useSelector((state: RootState) => selectCutChitSignatures(state, xref || "", ersDetails.sequence || "", processType || ""))

  const getNextSequenceAsString = (seq: string) => {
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
  const nextSequence = getNextSequenceAsString(ersDetails.sequence)
  const routings = ersDetails.routings;
  const openFirstRouting = ersDetails?.routings?.[0].operation || ""

  const DEFAULT_CC_NEXTJOB: PostCpjRoutingParameters = {
    xref: ersDetails.xref,
    seq: nextSequence,
    cpj_status: "NOT ISSUED",
    next_job: "REFIT"
  }

  const DEFAULT_CC_UPDATE_WELD_PROCEDURES: PrintCpjCardParameters = {
    xref: ersDetails.xref,
    seq: nextSequence,
    action: "W"
  }

  const DEFAULT_CPJ_CUTCHIT: CutChitRequestParams = {
    signaturesWithOqesAndFillers: [],
    xrefSeq: ersDetails.sequence,
    xrefId: ersDetails.xref,
    cutChitRouting: "NOT ISSUED",
    comment: "",
    processCode: "",
    processDescription: "",
    deficiencyCode: "",
    deficiencyDescription: "",
    ccNumber: "",
    ccReason: "",
    ccDate: "",
    ccRemarks: "",
    userDept: userInfo?.departmentnumber || "",
    userId: userInfo?.surname || "",
    userBadge: userInfo?.badge || "",
    processType: processType,
    lastModified: overallData?.overallData?.[0]?.lastModified,
    lastPrev: "FIT",
    rtType: "",
    info: JSON.stringify(ersInfo),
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
  const [cutChitCPJ, setCutChitCPJ] = useState<CutChitRequestParams>(DEFAULT_CPJ_CUTCHIT);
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

  //Function to help convert DB timestamp to a more user friendly UI date and time.  This applies to CPJ DB records only and not ERS timestamps.
  const convertUTCDateToLocalDate = (date: Date) => {
    const localDate = new Date(
      date.getTime() + date.getTimezoneOffset() * 60 * 1000
    );

    const offset = date.getTimezoneOffset() / 60;
    const hours = date.getHours();

    localDate.setHours(hours + offset);
    const intlDateTime = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: '2-digit', day: '2-digit', year: 'numeric', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' }).format(localDate)
    // console.log(intlDateTime)

    return intlDateTime;
  };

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

  const handleProcessChange = (event: Event) => {
    const processSelected = event.target.value;
    const reasonCauseCombined = combineReasonAndCause(processSelected, deficiency)
    const processDescription = processSelected.substring(3, processSelected.length).trim();

    setProcessChange(processSelected);
    setCutChit({ ...cutChit, cause_code: getFirstCharacterCode(processSelected), reason_and_cause: reasonCauseCombined })
    setCutChitCPJ({ ...cutChitCPJ, processCode: getFirstCharacterCode(processSelected), processDescription: processDescription })
  };

  const handleDeficiencyChange = (event: Event) => {

    const deficiencySelected = event.target.value;
    const reasonCauseCombined = combineReasonAndCause(process, event.target.value)
    const deficiencyDescription = deficiencySelected.substring(3, deficiencySelected.length).trim();

    setDeficiency(deficiencySelected);
    setCutChit({ ...cutChit, reason_code: getFirstCharacterCode(event.target.value), reason_and_cause: reasonCauseCombined })
    setCutChitCPJ({ ...cutChitCPJ, deficiencyCode: getFirstCharacterCode(deficiencySelected), deficiencyDescription: deficiencyDescription })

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

    if (openRoutings?.length === 0 && desktopRoutingsCleaned?.length > 0) {
      cutOpenRouting.current = "COMPL"
    }
    else {
      cutOpenRouting.current = openRoutings?.[0].operation
    }

    setCutChit({ ...cutChit, routing: desktopRoutingsCleaned })
  }

  function handleCutChitChangeCPJ(e: any, routings: any, routing: any, cutChitSignatures: any) {

    if (userInfo && ersInfo) {
      prevRoutingsCPJ.current.push(...prevRoutingsCPJ.current, oneAURecord(routing, userInfo, "P", ersInfo, processType, ""));
      setCutChitCPJ({ ...cutChitCPJ, signaturesWithOqesAndFillers: prevRoutingsCPJ.current })
    }
  }

  function handleCutChitChange(event: Event) {
    const reasonEntry = event.target.value;
    setCutChit({ ...cutChit, change_reason: reasonEntry })
    setCutChitCPJ({ ...cutChitCPJ, comment: reasonEntry })
  }

  function handleCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown") {
    if (reason !== 'backdropClick') {
      setIsCutChitDrawerOpen(false)
      setCutChit(DEFAULT_CUTCHIT);
      setProcessChange('')
      setDeficiency('')
      setPrevRoutings([])
      prevRoutingsCPJ.current = [];
    }
  }

  function handleCutChitSubmit() {
    processType === "Other" ? handleCutChitSubmitStructural() : handleCutChitSubmitNotStructural()
  }

  function handleCutChitSubmitStructural() {
    console.log(cutChit);
    console.log(cutChitSignatures);
    console.log(ersDetails);

    dispatch(putCpjRouting({ cancelTokenSource: null, forceRefresh: true }, cutChit))
      .then(data => {
        if (data.status.status === "Failed") {
          setCutChitErrorMessage(data.status.description);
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
    console.log(cutChitCPJ);

    (async () => {
      if (xref) {
        try {

          await dispatch(putCpjRouting({ cancelTokenSource: null }, cutChit))
          await dispatch(postCpjRouting({ cancelTokenSource: null }, nextJob))


          //Only run the update Weld Procedures if there are Prev'd records and XREF not preved up to COMPLETE else 622 error will occur on the service call.
          // if (prevRoutingsCPJ.current.length > 0 && this.notIssuedOrNewRouting !== "COMPLETE" && this.notIssuedOrNewRouting !== "FILE RT FILM PACKS") {
            
            await dispatch(postCPJCutChit({ cancelTokenSource: null, forceRefresh: true }, cutChitCPJ))
            
            if (prevRoutingsCPJ.current.length > 0) {
            await dispatch(printCpjCard({ cancelTokenSource: null }, updateWP))
            }

          setCutChitSuccessMessage(
            `Your Cut Chit has been submitted successfully. This record will deprogress to Sequence ${parseInt(ersDetails.sequence) + 1} with the next active Routing set to ${cutOpenRouting.current}.`)
          handleCancelClick();
          // console.log(ersDetails);
        } catch (error) {
          // const errorMessage = error?.response?.data?.responseMsg || error?.message || "Failed to Cut Chit!";
          setCutChitErrorMessage("ERROR");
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

  const getRoutingsLabel = (routing: any) => {
    const label1 = (processType === "Other") ? `${routing.operation} (${routing.status})` : `${routing.signature.routingType} (${routing.signature.signType})`
    const label2 = (processType === "Other") ? `Signed ${routing?.signatures?.[0].date} by ${routing?.signatures?.[0].name} (${routing?.signatures?.[0].badge})` : `Signed ${convertUTCDateToLocalDate(new Date(routing.signature.dateTime))} by ${routing.signature.username} (${routing.signature.badge})`
    return (
      <div>
        <Typography variant="subtitle2">{label1}</Typography>
        <Typography variant="caption" display="block">{label2}</Typography>
      </div>
    );
  };

  const nonDesktopRoutings = (cutChitSignatures: any) => {

    if (cutChitSignatures?.data?.filter((r: any) => r.signature.signType === "S" || r.signature.signType === "P").length === 0) {
      return (
        <Paper elevation={0} style={{ padding: "1rem", border: "dashed" }}>
          <Typography variant="caption" display="block">No Signatures are currently eligible to be PREV'ed</Typography>
        </Paper>
      )
    }

    return (
      cutChitSignatures?.data?.map((routing: any, index: number) => {

        if (routing.signature.signType === "S" || routing.signature.signType === "P")
          return (
            <Paper key={index} elevation={0} style={{ padding: "1rem", backgroundColor: theme.palette.grey[greyColor] }}>
              <FormControlLabel control={<Checkbox sx={{ pt: 3, pb: 3, pl: 3, m: 0 }} onChange={(e: Event) => handleCutChitChangeCPJ(e, routings, routing, cutChitSignatures)}
              />} label={getRoutingsLabel(routing)} />
            </Paper>
          )
      })
    )
  }

  const desktopRoutings = (routings: any) => {

    if (routings.filter((r: { status: string; }) => r.status === "S").length === 0) {
      return (<>
        <Paper elevation={0} style={{ padding: "1.5rem", border: "1px dashed", borderColor: theme.palette.grey[500] }}>
          <Typography variant="body2" display="block" textAlign="center" color="text.disabled">No Signatures are currently eligible to be PREV'ed</Typography>
        </Paper>
      </>)
    }
    return (
      routings?.map((routing: any, index: number) => {
        if (routing.status === "S")
          return <Paper elevation={0} style={{ padding: "1rem", backgroundColor: theme.palette.grey[greyColor] }}><FormControlLabel control={<Checkbox onChange={(e: Event) => handleCutChitChangeCB(e, routings, routing, cutChitSignatures)}
          />} label={getRoutingsLabel(routing)} /></Paper>
      })
    )
  }

  const list = (anchor: Anchor) => (
    <Box
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <div style={{ padding: ".5rem 1.5rem 1.5rem 1.5rem" }}>

        <Typography variant="overline">Sequence Progression</Typography>
        <Grid container>
          <Typography variant="h4">{ersDetails.sequence}</Typography>
          <IconButton>
            <ArrowForwardIcon style={{ color: "red", fontSize: ".8rem" }} />
          </IconButton>
          <Typography variant="h4">{nextSequence}</Typography>
        </Grid>
        <Typography paragraph variant="body2" textAlign="left" style={{ marginTop: "1rem" }} >Please ensure that you have reviewed ERS Comments, Tech-Pub-278 and all selected Procedures before submitting this Cut Chit.</Typography>
        <Typography paragraph variant="caption" color={'textSecondary'} style={{ marginBottom: "1rem" }}>* Indicates required fields</Typography>
        <div>
          <TextField
            variant="filled"
            id="processCodeDescription"
            value={process}
            select
            required
            fullWidth
            helperText=" "
            onChange={handleProcessChange}
            label="Process"
            style={{ marginBottom: ".5rem" }}
          >
            <MenuItem value="">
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
          </TextField>
        </div>

        <div>
          <TextField
            variant="filled"
            id="deficiencyDropDownList"
            value={deficiency}
            select
            required
            fullWidth
            helperText=" "
            onChange={handleDeficiencyChange}
            label="Deficiency"
          >
            <MenuItem value="">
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
          </TextField>
        </div>

        {/* <Divider style={{ width: "100%", margin: "1.5rem 0" }} /> */}

        <Typography style={{ marginBottom: "1rem", marginTop: "1.5rem" }} variant="subtitle1">What's the reason for this Cut Chit? *</Typography>
        <TexfieldWrapper
          variant="filled"
          inputProps={{ maxLength: 44 }}
          value={cutChit.change_reason}
          onChange={handleCutChitChange}
          helperText='44 character max'
          required
          label='Reason for Change' />
        {/* <Divider style={{ width: "100%", margin: "1.5rem 0" }} /> */}

        <Typography variant="subtitle1" style={{ marginBottom: "1rem", marginTop: "1.5rem"  }}>Do any of the following Signatures need to be PREV'ed?</Typography>
        <FormGroup>
          {(processType === "Other") ? desktopRoutings(routings) : nonDesktopRoutings(cutChitSignatures)}
        </FormGroup>
        <Button variant="contained" fullWidth sx={{ mt: 5 }} startIcon={isLoading ? <CircularProgress size={25} /> : undefined} onClick={() => setCutChitReviewOpen(true)} disabled={isLoading || isDisabled}>Submit</Button>
      </div>
    </Box >
  );

  return (
    <>
      <CutChitReview xref={xref} open={cutChitReviewOpen} handleCutChitSubmit={handleCutChitSubmit} onClose={() => setCutChitReviewOpen(false)} />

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
          style: {
            overflowX: 'hidden',
            width: drawerWidth
            // width: '20rem'
          }
        }}

        anchor={'right'}
        open={open}
        onClose={toggleDrawer('right', false)}
      >
        <AppBarStyled position="sticky"
          elevation={0}
          color={'inherit'}
        >
          <Toolbar style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            padding: "0 1rem 0 1.5rem",
          }}>

            <Typography variant={'h6'}>Cut Chit</Typography>
            <div style={{ gap: "1rem" }}>
              <span>
                <Tooltip title={'Pinned'}>
                  <IconButton onClick={undefined}>
                    <PushPinOutlined />
                    {/* <PushPinOutlined style={{ transform: 'scale(-1)' }} /> */}
                  </IconButton>
                </Tooltip>
                <Tooltip title={'Cancel & Close'}>
                  <IconButton onClick={handleCancelClick}>
                    <CloseIcon style={{ transform: 'scale(-1)' }} />
                  </IconButton>
                </Tooltip>
              </span>
            </div>
          </Toolbar>
        </AppBarStyled>
        {list('right')}
      </Drawer>
    </>
  );
}
