import {ContentProps} from "./ContentProps";
import CachedIcon from '@mui/icons-material/Cached';
import AddIcon from '@mui/icons-material/Add';
import { Grid, Button, styled, Card, Paper, Typography, Chip, useTheme, Dialog, DialogTitle, DialogContent, TextField, DialogActions, CircularProgress, AlertProps } from "@mui/material";
import { WeldProc } from "../../../model";
import { useDispatch, useSelector } from "react-redux";
import { getERSDetails, openAlertSnackbar, postWeldProcedure, postWeldProcedureAction, printCpjCard, setAlertDialogProps } from "../../../redux/actions";
import { DispatchType, RootState } from "../../../redux/store";
import { useState } from "react";
import { PostWeldProcedureParameters } from "../../../model/ers/Ers";
import { selectPostWeldProcedureRequest } from "../../../redux/selectors";
import { AlertDialog, AlertDialogProps } from "@d604/origin-ui";
import { ProceduresBlankCanvasState } from "../../../svg/ProceduresBlankCanvasState";
import { DEFAULT_ERROR_ALERT_MESSAGE } from "../../../constants/Strings";

const CachedIconWrapper = styled(CachedIcon)(({theme}) => ({
    transform:'rotate(90deg)',
}));

const PaperWrapper = styled(Paper)(({theme}) => ({
    padding:'1.5rem',
}));

const DivWrapper = styled('div')(({theme}) => ({
  display:'flex',
  verticalAlign:'center',
  alignContent:'center',
  justifyContent:'space-between',
  marginBottom:'1rem',
  position:'relative',
}));

const LastDiv = styled('div')(({theme}) => ({
    display:'flex',
    verticalAlign:'center',
    alignContent:'center',
    justifyContent:'space-between',
  }));

const SelectedDiv = styled('div')(({theme}) => ({
    backgroundColor:theme.palette.primary.main,
    position:'relative',
    top:'-1.5rem',
    float:'right',
    borderRadius:'0 0 .5rem .5rem',
    display:'inline',
    padding:'.125rem 1rem'
  }));


const TexfieldWrapper = styled(TextField)(({theme}) => ({
    width:'100%'
}));



type ProcedureAction = 'S' | 'D'
interface ProcedureCardProps {
    weldProcedure: WeldProc
    onClick: (weldProcedure: WeldProc, action: ProcedureAction) => void
    isCurrentSequence: boolean,
    isLoading: boolean
}

interface AddProcedureDialogProps {
    open: boolean,
    onClose: () => void
    xref: string
    handleOnSuccessClose: ()=>void
}

type Event = React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>

const DEFAULT_PROCEDURE: PostWeldProcedureParameters = {
    wp_selected: "M",
    wp_prev_sel:  "",
    wp_tech_sht:  "",
    wp_revision:  "",
    wp_consum:  "",
    wp_proc:  "",
    wp_pos1:  "",
    wp_pos2:  "",
    wp_pos3:  "",
    wp_pos4:  "",
    wp_pos5:  "",
    wp_pos6:  ""
}

function AddProcedureDialog({open, onClose, xref, handleOnSuccessClose}: AddProcedureDialogProps){
    const [procedure, setProcedure] = useState<PostWeldProcedureParameters>(DEFAULT_PROCEDURE);
    const [error, setError] = useState<string>('');
    const dispatch: DispatchType = useDispatch();
    const postWeldProcedureState = useSelector((state:RootState)=> selectPostWeldProcedureRequest(state, xref));
    const isLoading = !!postWeldProcedureState?.isFetching;
    const isDisabled = !procedure.wp_consum || !procedure.wp_proc || !procedure.wp_revision || !procedure.wp_tech_sht || !procedure.wp_pos1;

    function handleProcedureChange(updatedProcedure:PostWeldProcedureParameters){
        setProcedure(updatedProcedure);
    }

    function handleCancelClick(event?: {}, reason?: "backdropClick" | "escapeKeyDown"){
        if(reason !== 'backdropClick'){
            onClose();
            setProcedure(DEFAULT_PROCEDURE);
        }
    }

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
          open: false,
          onClose: () => {},
        };
        dispatch(setAlertDialogProps(alertDialogProps));
      }
    
      const alertDialogProps: AlertDialogProps = {
        title: '',
        message: '',
        open: true,
        onClose: handleCloseAlertDialog,
        variant: 'error',
        action: 'Close',
      };

    function handleAddClick(){
        dispatch(postWeldProcedure({cancelTokenSource:null, forceRefresh:true}, xref, procedure))
        .then(data=>{
            handleOnSuccessClose();
            const alertProps: AlertProps = {
                severity: 'success',
              };
              dispatch(openAlertSnackbar('Procedure added!', alertProps));
        })
        .catch(error=>{
            const errorMessage = error?.response?.data?.responseMsg || error?.message || "Failed to Add Procedure!";
            alertDialogProps.title = "Oops, couldn't add Procedure!";
            alertDialogProps.message = DEFAULT_ERROR_ALERT_MESSAGE
            dispatch(setAlertDialogProps(alertDialogProps));
            console.log(error)
        })
    }


    return <Dialog fullWidth maxWidth='sm' onClose = {handleCancelClick} open={open}>
            <DialogTitle>Add Procedure</DialogTitle>
            <DialogContent>
                <Grid
                    container
                    sx ={{marginTop:'.25rem'}}
                    columnSpacing={2}
                    rowSpacing={2}
                    direction="row"
                    justifyContent="flex-start"
                    alignItems="flex-start"
                >
                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper
                            variant="filled"
                            inputProps={{ maxLength: 13 }}
                            value={procedure.wp_tech_sht}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_tech_sht: e.target.value})}
                            helperText = '13 character max' 
                            required 
                            label = 'Technique Sheet'/>
                    </Grid>

                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper 
                            variant="filled"
                            inputProps={{ maxLength: 2 }}
                            value={procedure.wp_revision}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_revision: e.target.value})}
                            helperText = '2 character max' 
                            required 
                            label = 'Revision'/>
                    </Grid>
            
            
                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper 
                            variant="filled"
                            inputProps={{ maxLength: 5 }}
                            value={procedure.wp_consum}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_consum: e.target.value})}
                            helperText ='5 character max' 
                            required 
                            label='Electrode'/>
                    </Grid>

                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper 
                            variant="filled"
                            inputProps={{ maxLength: 5 }}
                            value={procedure.wp_proc}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_proc: e.target.value})}
                            helperText ='5 character max' 
                            required 
                            label='Procedure'/>
                    </Grid>
            
            
                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper 
                            variant="filled"
                            inputProps={{ maxLength: 2 }}
                            value={procedure.wp_pos1}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_pos1: e.target.value})}
                            helperText ='2 character max' 
                            required 
                            label='Position 1'/>
                    </Grid>

                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper
                            variant="filled" 
                            inputProps={{ maxLength: 2 }}
                            value={procedure.wp_pos2}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_pos2: e.target.value})}
                            helperText ='2 character max'  
                            label='Position 2'/>
                    </Grid>
            
                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper 
                            variant="filled"
                            inputProps={{ maxLength: 2 }}
                            value={procedure.wp_pos3}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_pos3: e.target.value})}
                            helperText ='2 character max'  
                            label='Position 3'/>
                    </Grid>

                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper 
                            variant="filled"
                            inputProps={{ maxLength: 2 }}
                            value={procedure.wp_pos4}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_pos4: e.target.value})}
                            helperText ='2 character max' 
                            label='Position 4'/>
                    </Grid>
            
                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper 
                            variant="filled"
                            inputProps={{ maxLength: 2 }}
                            value={procedure.wp_pos5}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_pos5: e.target.value})}
                            helperText ='2 character max'  
                            label='Position 5'/>
                    </Grid>

                    <Grid item md ={6} xs ={12}>
                        <TexfieldWrapper 
                            variant="filled"
                            inputProps={{ maxLength: 2 }}
                            value={procedure.wp_pos6}
                            onChange={(e: Event)=>handleProcedureChange({...procedure, wp_pos6: e.target.value})}
                            helperText ='2 character max'  
                            label='Position 6'/>
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions sx ={{paddingLeft:'24px', paddingRight:'24px'}}>
                <Typography  variant="caption" color={'textSecondary'}>* Indicates required fields</Typography>
                <div style={{flex: '1 0 0'}} />
                <Button onClick = {handleCancelClick} disabled = {isLoading}>Cancel</Button>
                <Button startIcon={isLoading?<CircularProgress size ={25}/>:undefined} onClick = {handleAddClick} disabled = {isLoading ||isDisabled}>Add</Button>
            </DialogActions>

    </Dialog>

}

function ProcedureCard({weldProcedure, onClick, isCurrentSequence, isLoading}: ProcedureCardProps){
    const selected = weldProcedure.wp_selected?.trim() === 'S' || weldProcedure.wp_selected?.trim() === 'M';
    const isDisabled = weldProcedure.wp_tech_sht.trim().toUpperCase() === "NO-PROC" || weldProcedure.wp_tech_sht.trim().toUpperCase() === "NO PROC" || !isCurrentSequence || isLoading
    const theme = useTheme();

    return <PaperWrapper sx ={selected?{border:'3px solid', borderColor:theme.palette.primary.main}:undefined} >
        {selected?<SelectedDiv><Typography variant="caption" sx ={{color:'white'}}>Selected</Typography></SelectedDiv>:null}
        <Typography variant="body2" color={'textSecondary'}>TECHNIQUE SHEET</Typography>
        <Typography variant="h6" >{weldProcedure.wp_tech_sht.trim()} - Rev {weldProcedure.wp_revision.trim()}</Typography>
        <Typography variant="body2" color={'textSecondary'}>Electrode: {weldProcedure.wp_consum.trim()}</Typography>
        <Chip sx={{marginTop:'1.5rem', marginBottom:'1.5rem'}} size="small" label = {"Procedure: " + weldProcedure.wp_proc?.trim()}/>
        <DivWrapper>
            <div>
                <Typography variant="body2" color={'textSecondary'}>POSITION 1</Typography>
                <Typography variant="h6" >{weldProcedure.wp_pos1?.trim()  || '--'}</Typography>
            </div>
            <div>
                <Typography variant="body2" color={'textSecondary'}>POSITION 2</Typography>
                <Typography variant="h6" >{weldProcedure.wp_pos2?.trim()  || '--'}</Typography>
            </div>
            <div>
                <Typography variant="body2" color={'textSecondary'}>POSITION 3</Typography>
                <Typography variant="h6" >{weldProcedure.wp_pos3?.trim()  || '--'}</Typography>
            </div>
        </DivWrapper>
        <DivWrapper>
            <div>
                <Typography variant="body2" color={'textSecondary'}>POSITION 4</Typography>
                <Typography variant="h6" >{weldProcedure.wp_pos4?.trim() || '--'}</Typography>
            </div>
            <div>
                <Typography variant="body2" color={'textSecondary'}>POSITION 5</Typography>
                <Typography variant="h6" >{weldProcedure.wp_pos5?.trim()  || '--'}</Typography>
            </div>
            <div>
                <Typography variant="body2" color={'textSecondary'}>POSITION 6</Typography>
                <Typography variant="h6" >{weldProcedure.wp_pos6?.trim()  || '--'}</Typography>
            </div>
            
        </DivWrapper>
        <LastDiv>
            <Button disabled={isDisabled} onClick={()=>onClick(weldProcedure, selected?'D':'S')}>{selected?'Deselect':'Select'}</Button>
            <div style={{flex: '1 0 0'}} />
             {(weldProcedure.wp_selected.trim() === 'M')
             ||(weldProcedure.wp_selected.trim() === 'X')? <Chip variant="filled" color="secondary" label ={'Manual'}/>: undefined}
        </LastDiv>
       
    </PaperWrapper>

}

interface ProceduresLoadingInterface {
    [key: string]: boolean
}

export function ProceduresContent({ersDetails, isCurrentSequence=true}: ContentProps) {
    const weldProcedures = ersDetails?.weldProcs || [];
    const xref = ersDetails?.xref;

    const dispatch: DispatchType = useDispatch();

    const [addProcedureOpen, setAddProcedureOpen] = useState(false);
    const [procedureLoading, setProcedureLoading] = useState<ProceduresLoadingInterface>({})

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
          open: false,
          onClose: () => {},
        };
        dispatch(setAlertDialogProps(alertDialogProps));
      }
    
      const alertDialogProps: AlertDialogProps = {
        title: '',
        message: '',
        open: true,
        onClose: handleCloseAlertDialog,
        variant: 'error',
        action: 'Close',
      };

    function handleWeldProcedureClick (weldProcedure: WeldProc, action: ProcedureAction){
        const wpKey = `${weldProcedure.wp_tech_sht}_${weldProcedure.wp_revision}_${weldProcedure.wp_selected}`
        setProcedureLoading((prev)=>({...prev, [wpKey]: true}))
        dispatch(postWeldProcedureAction({cancelTokenSource:null, forceRefresh:true}, xref, action,  weldProcedure))
        .then(data=>{
            const alertProps: AlertProps = {
                severity: 'success',
            };
            setProcedureLoading((prev)=>({...prev, [wpKey]: false}))
            dispatch(openAlertSnackbar(action ==='D'?'Procedure diselected!':'Procedure selected!', alertProps));
            dispatch(getERSDetails({cancelTokenSource:null, forceRefresh:true}, xref))
        })
        .catch(error=>{
            setProcedureLoading((prev)=>({...prev, [wpKey]: false}))
            alertDialogProps.title = `Oops, couldn't ${action ==='D'?'deselect':'select'} Procedure!`;
            alertDialogProps.message = DEFAULT_ERROR_ALERT_MESSAGE
            dispatch(setAlertDialogProps(alertDialogProps));
            console.log(error)
        })
    }

    async function  handleUpdateListClick (){
        try{
            await dispatch(printCpjCard({cancelTokenSource:null, forceRefresh:true}, {xref, seq:ersDetails?.sequence, action:'W'}));

            await dispatch(getERSDetails({cancelTokenSource:null, forceRefresh:true}, xref))
           
        }catch(error){
            console.log(error)
        }
        
    }

    function handleOnSuccessClose(){
        setAddProcedureOpen(false);
        handleUpdateListClick();
    }

    return <Grid
            container
            direction="column"
            justifyContent="flex-start"
            alignItems="flex-start">
                <AddProcedureDialog  xref = {xref} open={addProcedureOpen} onClose={()=> setAddProcedureOpen(false)} handleOnSuccessClose ={handleOnSuccessClose}/>
                <Grid 
                    item 
                    container
                    direction="row"
                    columnSpacing={1}
                    justifyContent="flex-start"
                    alignItems="flex-start">
                        <Grid item > 
                            <Button
                                disabled={!isCurrentSequence}
                                onClick={()=> setAddProcedureOpen(true)}
                                variant="outlined"
                                startIcon={<AddIcon/>}>
                                    Add Procedure
                            </Button>
                        </Grid>
                        <Grid item > 
                            <Button
                                disabled={!isCurrentSequence}
                                onClick={handleUpdateListClick}
                                variant="outlined"
                                startIcon={<CachedIconWrapper />}>
                                    Update List
                            </Button>
                        </Grid>

                </Grid>
                {weldProcedures.length?<Grid
                    item 
                    container
                    direction="row"    
                    marginTop={'1rem'}           
                    columnSpacing={3}
                    rowGap={3}
                    justifyContent="flex-start"
                    alignItems="flex-start">
                        {weldProcedures.map((item: WeldProc, index: number)=>{
                            return <Grid xl = {3} lg ={3} md ={6}  xs={12} item key ={item.wp_tech_sht + index}>
                                        <ProcedureCard weldProcedure={item} onClick={handleWeldProcedureClick} isCurrentSequence={isCurrentSequence} isLoading={procedureLoading[`${item.wp_tech_sht}_${item.wp_revision}_${item.wp_selected}`]}/>
                                </Grid>
                        })}
                </Grid>:
                <Grid 
                    sx = {{marginTop:'15rem'}}
                    item 
                    container
                    textAlign={'center'}
                    justifyContent={'center'}
                    alignItems={'center'}
                    direction={'column'}
                    >
                  <Grid item><ProceduresBlankCanvasState/></Grid>
                  <Grid item><Typography variant="h5">No Procedures Yet! </Typography></Grid>
                  <Grid item ><Typography color={'textSecondary'} variant="subtitle2" sx={{maxWidth:'28rem'}}>There are currently no Procedures for this record. Use the buttons in the toolbar above to start adding them. </Typography></Grid>

                 </Grid>}
            </Grid>
}