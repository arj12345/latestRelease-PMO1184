import React from 'react';
import Button from '@material-ui/core/Button';
import { fade, makeStyles } from '@material-ui/core/styles';
import DeleteIcon from '@material-ui/icons/Delete';
import CloudUploadIcon from '@material-ui/icons/CloudUpload';
import KeyboardVoiceIcon from '@material-ui/icons/KeyboardVoice';
import Icon from '@material-ui/core/Icon';
import SaveIcon from '@material-ui/icons/Save';
import CreateOutlinedIcon from '@material-ui/icons/CreateOutlined';

const useStyles = makeStyles(theme => ({
  button: {
    margin: theme.spacing(1),
    backgroundColor: '#3498db',
    "&:hover": {
        backgroundColor: fade('#3498db', .7)
      },
  },
}));

export default function CustomButton(props) {
  const classes = useStyles();

  return (
    <div>

      <Button
        variant="contained"
        color="primary"
        className={classes.button}
        startIcon={<CreateOutlinedIcon />}
      >
        {props.text}
      </Button>
      
    </div>
  );
}
