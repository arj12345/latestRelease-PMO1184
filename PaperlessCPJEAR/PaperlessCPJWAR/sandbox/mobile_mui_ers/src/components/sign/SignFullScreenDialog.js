import React from 'react';
import { Box, Grid, Container } from '@material-ui/core/';
import { alpha, makeStyles } from '@material-ui/core/styles';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import ListItemText from '@material-ui/core/ListItemText';
import ListItem from '@material-ui/core/ListItem';
import List from '@material-ui/core/List';
import Divider from '@material-ui/core/Divider';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import IconButton from '@material-ui/core/IconButton';
import Typography from '@material-ui/core/Typography';
import CloseIcon from '@material-ui/icons/Close';
import Slide from '@material-ui/core/Slide';
import FileCopyIcon from '@material-ui/icons/FileCopyOutlined';
import SaveIcon from '@material-ui/icons/Save';
import SpeedDial from '@material-ui/lab/SpeedDial';
import SpeedDialAction from '@material-ui/lab/SpeedDialAction';
import EditOutlinedIcon from '@material-ui/icons/EditOutlined';
import TextField from '@material-ui/core/TextField';
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import { EBDT_BASE } from "../../Constants";
import axios from "axios";
import CloudUploadIcon from '@material-ui/icons/CloudUpload';

const useStyles = makeStyles(theme => ({
  appBar: {
    position: 'relative',
    backgroundColor: '#103859',
  },
  title: {
    marginLeft: theme.spacing(2),
    flex: 1,
  },
  root: {
    // height: 380,
    // transform: 'translateZ(0px)',
    // flexGrow: 1,
    
  },
  textFields: {
    width: '20%'
  },
  commentField: {
    width: '40%'
  },
  speedDial: {
    position: 'fixed',
    bottom: theme.spacing(2),
    right: theme.spacing(2),
    top: theme.spacing(50),
    // marginTop: '50%',
    // marginBottom: '50%'
  },
  icon: {
    backgroundColor: "#3498db",
    "&:hover": {
      backgroundColor: "#1f74ad" //alpha("#3498db", 0.7)
    }
  }
}));


const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction='up' ref={ref} {...props} />;
});

export default function SignFullScreenDialog(props) {
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const [openSpeedDial, setOpenSpeedDial] = React.useState(false);
  const [value, setValue] = React.useState('Sign');
  const xref = props.xref;
  const handleSubmit = props.handleSubmit;
  const openCloseSignDrawer = props.openCloseSignDrawer;

  const nextJobTrimmed = props.nextJob ? props.nextJob.trim() : null;


  const handleChange = event => {
    setValue(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpenSpeedDial = () => {
    setOpenSpeedDial(true);
  };

  const handleCloseSpeedDial = () => {
    setOpenSpeedDial(false);
  };

  const actions = [
    { icon: <CloudUploadIcon />, name: 'Sign/Partial', onClick: handleOpen},
    { icon: <CloudUploadIcon />, name: 'Sign/Partial Drawer', onClick: openCloseSignDrawer},
    // { icon: <SaveIcon />, name: 'Kick' },
  ];

const defaultValue = data =>{
  if(data.value){
    return data.value;
  }
  else{
    return '';
  }
}

const oqeFieldMap = (data, index) => {

  if(data.required === 'F'){
    return(<TextField className={classes.textFields}
      key={index}
      inputProps={{style: { textTransform: "uppercase" }, maxLength: data.length }}
      margin='dense'
      id={data.labelName}
      label={data.labelName}
      defaultValue={defaultValue(data)}
      //fullWidth
      variant='outlined'
    />);
  }
  else if(data.required === 'T'){
    return(<TextField className={classes.textFields}
      required
      key={index}
      inputProps={{style: { textTransform: "uppercase" }, maxLength: data.length }}
      margin='dense'
      id={data.labelName}
      label={data.labelName}
      defaultValue={defaultValue(data)}
      //fullWidth
      variant='outlined'
    />);
  }
  else{
    return null;
  }
}

const oqeListPayload = (
  oqeList
) => {
  const payload = {
    oqeField: oqeList
  }

  return payload
}

const signoffPayLoad = (
  signoffOption,
  comment,
  oqeListPayload,
) => {
  const payload = {
    signoffOption: signoffOption,
    comment: comment,
    oqeFieldList: oqeListPayload,
  };

  return payload;
};

const singleOQEPayload = (
  labelName,
  legacyName,
  required,
  value,
  length,
  sequence,
) => {
  const payload = {
    labelName: labelName,
    legacyName: legacyName,
    required: required,
    value: value,
    length: length,
    sequence: sequence,
  };

  return payload;

};

const createOQEList = data =>{

  const labelName = data.labelName;
  const legacyName = data.legacyName;
  const required = data.required;
  const value = document.getElementById(data.labelName).value;
  const length = data.length;
  const sequence = data.sequence;

  const singleOQE = singleOQEPayload(labelName, legacyName, required, value, length, sequence);

  return singleOQE;
}

const executeSign = () => {
  if(props.oqeData){

    const oqeList = props.oqeData.map(oqeData => (
      createOQEList(oqeData)
    ));

    const oqeListPL = oqeListPayload(oqeList);

    createSignoffPayload(oqeListPL);
  }
  else{
    createSignoffPayload(null);
  }

}

  //Web Service call to attempt to add new weld procedure form 
  const createSignoffPayload = oqeListPayloadArray => {

    //setLoadingAction(true);

    const postURL = EBDT_BASE + '/rest/ersso/signature/signoff/' + xref;

    const signoffOption = value;
    const comment = document.getElementById('comment').value;

    //const oqeFieldList = oqeList;


    axios
      .post(
        postURL,
        JSON.stringify(
          signoffPayLoad(
            signoffOption,
            comment,
            oqeListPayloadArray,
          )
        ),
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )
      .then(
        response => {
          console.log(response);
          //setLoadingAction(false);
          alert(response.data.status + ':  ' + response.data.responseMsg);
          handleSubmit(xref);
          //handleClose(); 
        },
        error => {
          //setLoadingAction(false);
          alert(error);
          console.log(error);
        }
      );
  };

  return (
    <div>
        <SpeedDial 
            FabProps={{className: classes.icon}}
            ariaLabel='SignOff'
            className={classes.speedDial}
            icon={<EditOutlinedIcon />}
            onOpen={handleOpenSpeedDial}
            onClose={handleCloseSpeedDial}
            open={openSpeedDial}
        >
            {actions.map(action => (
            <SpeedDialAction
                key={action.name}
                icon={action.icon}
                tooltipTitle={action.name}
                tooltipOpen
                onClick={action.onClick}
                open={openSpeedDial}
            />
            ))}
        </SpeedDial>
      <Dialog fullScreen open={open} onClose={handleClose} TransitionComponent={Transition}>
        <AppBar className={classes.appBar}>
          <Toolbar>
            <IconButton edge='start' color='inherit' onClick={handleClose} aria-label='close'>
              <CloseIcon />
            </IconButton>
            <Typography variant='h6' className={classes.title}>
              Sign record
            </Typography>
            {nextJobTrimmed === 'COMPL' ? (
            null
            ) : (
            <Button autoFocus color='inherit' onClick={executeSign}>
              <EditOutlinedIcon /> EXECUTE SIGN
            </Button>)}
          </Toolbar>
        </AppBar>

        <Container>
        {nextJobTrimmed === 'COMPL' ? (
        null
        ) : (
        <RadioGroup aria-label='signoption' name='signoption' row={true} value={value} onChange={handleChange}>
        <FormControlLabel value='Sign' control={<Radio color='primary'/>} label='Sign' />
        <FormControlLabel value='Partial' control={<Radio color='primary'/>} label='Partial' />
        </RadioGroup>)}
        
        {nextJobTrimmed === 'COMPL' ? (
            <Typography variant='h6' className={classes.title}>
            This XREF is complete.
            </Typography>
            ): value === 'Sign' ?
            (<TextField className={classes.commentField}
            inputProps={{ maxLength: 50 }}
            margin='dense'
            id='comment'
            label='Comment'
            //fullWidth
            variant='outlined'
            />): <TextField className={classes.commentField}
            required
            inputProps={{style: { textTransform: "uppercase" }, maxLength: 50 }}
            margin='dense'
            id='comment'
            label='Comment'
            //fullWidth
            variant='outlined'
            />}

        {props.oqeData ? (

            <div>
            {props.oqeData.map((oqeData, index) => (
              oqeFieldMap(oqeData, index)
            ))}
            
            </div>
          
        ) : null}

        </Container>
      </Dialog>
    </div>
  );
}
