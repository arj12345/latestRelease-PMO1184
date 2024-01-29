import { UnderConstructionPage } from "@d604/origin-ui";
import {ContentProps} from "./ContentProps";
import CachedIcon from '@mui/icons-material/Cached';
import AddIcon from '@mui/icons-material/Add';
import { Grid, Button, styled, Card, Paper, Typography, Chip, useTheme, Dialog, DialogTitle, DialogContent, TextField, DialogActions } from "@mui/material";
import { WeldProc } from "../../../model";
import { useDispatch } from "react-redux";
import { postWeldProcedureAction } from "../../../redux/actions";
import { DispatchType } from "../../../redux/store";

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
}

interface AddProcedureDialogProps {
    open: boolean,
    onClose: (event: {}, reason?: "backdropClick" | "escapeKeyDown") => void
}


function AddProcedureDialog({open, onClose}: AddProcedureDialogProps){
    return <Dialog fullWidth maxWidth='sm' onClose = {onClose} open={open}>
            <DialogTitle>Add Procedure </DialogTitle>
            <DialogContent>
                <Grid
                    container
                    direction="column"
                    justifyContent="flex-start"
                    rowSpacing={2}
                    alignItems="flex-start"
                >
                    <Grid
                        container
                        item
                        sx ={{marginTop:'.125rem'}}
                        columnSpacing={3}
                        direction="row"
                        justifyContent="flex-start"
                        alignItems="flex-start"
                        >
                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText = '13 character max' required label = 'Technique Sheet'/>
                            </Grid>

                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText = '2 character max' required label = 'Revision'/>
                            </Grid>
                    </Grid>
                    <Grid
                        container
                        item
                        columnSpacing={3}
                        direction="row"
                        justifyContent="flex-start"
                        alignItems="flex-start"
                        >
                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText ='13 character max' required label='Electrode'/>
                            </Grid>

                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText ='2 character max' required label='Procedure'/>
                            </Grid>
                    </Grid>
                    <Grid
                        container
                        item
                        columnSpacing={3}
                        direction="row"
                        justifyContent="flex-start"
                        alignItems="flex-start"
                        >
                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText ='2 character max' required label='Position 1'/>
                            </Grid>

                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText ='2 character max'  label='Position 2'/>
                            </Grid>
                    </Grid>
                    <Grid
                        container
                        item
                        columnSpacing={3}
                        direction="row"
                        justifyContent="flex-start"
                        alignItems="flex-start"
                        >
                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText ='2 character max'  label='Position 3'/>
                            </Grid>

                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText ='2 character max'  label='Position 4'/>
                            </Grid>
                    </Grid>
                    <Grid
                        container
                        item
                        columnSpacing={3}
                        direction="row"
                        justifyContent="flex-start"
                        alignItems="flex-start"
                        >
                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText ='2 character max'  label='Position 5'/>
                            </Grid>

                            <Grid item xs ={6}>
                                <TexfieldWrapper helperText ='2 character max'  label='Position 6'/>
                            </Grid>
                    </Grid>

                    
                </Grid>
            </DialogContent>
            <DialogActions sx ={{display:'flex'}}>
{/* TODO */}
            </DialogActions>

    </Dialog>

}

function ProcedureCard({weldProcedure, onClick}: ProcedureCardProps){
    const selected = weldProcedure.wp_selected?.trim() === 'S';
    const theme = useTheme();

    return <PaperWrapper sx ={selected?{border:'3px solid', borderColor:theme.palette.primary.main}:undefined} >
        {selected?<SelectedDiv><Typography variant="caption" sx ={{color:'white'}}>Selected</Typography></SelectedDiv>:null}
        <Typography variant="body2" color={'textSecondary'}>TECHNIQUE SHEET</Typography>
        <Typography variant="h6" >{weldProcedure.wp_tech_sht.trim()} - Rev {weldProcedure.wp_revision.trim()}</Typography>
        <Typography variant="body2" color={'textSecondary'}>Electrode: {weldProcedure.wp_consum.trim()}</Typography>
        <Chip sx={{marginTop:'1rem', marginBottom:'1rem'}} size="small" label = {"Procedure: " + weldProcedure.wp_proc?.trim()}/>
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
        <Button onClick={()=>onClick(weldProcedure, selected?'D':'S')}>{selected?'Deselect':'Select'}</Button>
    </PaperWrapper>

}

export function ProceduresContent({ersDetails}: ContentProps) {
    const weldProcedures = ersDetails?.weldProcs || [];
    const xref = ersDetails?.xref;

    const dispatch: DispatchType = useDispatch();

    function handleWeldProcedureClick (weldProcedure: WeldProc, action: ProcedureAction){
        dispatch(postWeldProcedureAction({cancelTokenSource:null}, xref, action,  weldProcedure))
        .catch(error=>{
            console.log(error)
        })
    }

    console.log(weldProcedures,'weldProcedures')
    return <Grid
            container
            direction="column"
            justifyContent="flex-start"
            alignItems="flex-start">
                <AddProcedureDialog open={true} onClose={function (event: {}, reason?: "backdropClick" | "escapeKeyDown" | undefined): void {
            throw new Error("Function not implemented.");
        } }/>
                <Grid 
                    item 
                    container
                    direction="row"
                    columnSpacing={1}
                    justifyContent="flex-start"
                    alignItems="flex-start">
                        <Grid item > 
                            <Button 
                                variant="outlined"
                                startIcon={<AddIcon/>}>
                                    Add Procedure
                            </Button>
                        </Grid>
                        <Grid item > 
                            <Button 
                                variant="outlined"
                                startIcon={<CachedIconWrapper />}>
                                    Update List
                            </Button>
                        </Grid>

                </Grid>
                <Grid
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
                                        <ProcedureCard weldProcedure={item} onClick={handleWeldProcedureClick}/>
                                </Grid>
                        })}
                </Grid>
    </Grid>
}