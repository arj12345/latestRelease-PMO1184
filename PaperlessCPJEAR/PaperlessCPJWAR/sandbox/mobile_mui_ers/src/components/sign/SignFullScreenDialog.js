import React from 'react';
import { Box, Grid, Container } from '@material-ui/core/';
import { fade, makeStyles } from '@material-ui/core/styles';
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
    backgroundColor: '#103859',
    '&:hover': {
      backgroundColor: fade('#103859', 0.8)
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
    { icon: <FileCopyIcon />, name: 'Sign/Partial', onClick: handleOpen},
    { icon: <SaveIcon />, name: 'Kick' },
];

const defaultValue = data =>{
  if(data.value){
    return data.value;
  }
  else{
    return '';
  }
}

const oqeFieldMap = data => {

  if(data.required === 'F'){
    return(<TextField className={classes.textFields}
      inputProps={{ maxLength: data.length }}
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
      inputProps={{ maxLength: data.length }}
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

const executeSign = () => {


}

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
            <Button autoFocus color='inherit' onClick={handleClose}>
              <EditOutlinedIcon /> EXECUTE SIGN
            </Button>
          </Toolbar>
        </AppBar>

        <Container>
        <RadioGroup aria-label='signoption' name='signoption' row={true} value={value} onChange={handleChange}>
        <FormControlLabel value='Sign' control={<Radio color='primary'/>} label='Sign' />
        <FormControlLabel value='Partial' control={<Radio color='primary'/>} label='Partial' />
        </RadioGroup>

        {value === 'Sign' ? (
            <TextField className={classes.commentField}
            inputProps={{ maxLength: 50 }}
            margin='dense'
            id='comments'
            label='Comment'
            //fullWidth
            variant='outlined'
            />):
            (<TextField className={classes.commentField}
            required
            inputProps={{ maxLength: 50 }}
            margin='dense'
            id='comments'
            label='Comment'
            //fullWidth
            variant='outlined'
            />)}

        {props.oqeData ? (

            <div>
            {props.oqeData.map(oqeData => (
              oqeFieldMap(oqeData)
            ))}
            
            </div>
          
        ) : null}

        </Container>
      </Dialog>
    </div>
  );
}
