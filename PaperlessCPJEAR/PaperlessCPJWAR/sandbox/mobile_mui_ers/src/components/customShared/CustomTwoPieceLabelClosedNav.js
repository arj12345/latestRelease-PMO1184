import React from 'react';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles({
  root: {
    width: '100%',
    maxWidth: 500,
  },
  titleStyle: {
    fontFamily: 'Roboto',
    fontSize: '12px',
    fontWeight: '300',
    color: 'rgb(255,255,255,0.54)',
  },
  infoStyle: {
    fontFamily: 'Roboto',
    fontSize: '16px',
    fontWeight: '300',
    color: 'rgb(255,255,255,0.87)',
  }
});

export default function CustomTwoPieceLabelOpenNav(props) {
  const classes = useStyles();

  return (
    <div className={classes.root}>
    
    <Typography className={classes.titleStyle}>
            {props.title}
    </Typography>
    
    <Typography className={classes.infoStyle}>
            {props.info}
    </Typography>

    </div>
  );
}