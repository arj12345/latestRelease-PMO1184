import React from 'react';
import clsx from 'clsx';
import { makeStyles, useTheme } from '@material-ui/core/styles';
import Drawer from '@material-ui/core/Drawer';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import List from '@material-ui/core/List';
import CssBaseline from '@material-ui/core/CssBaseline';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import IconButton from '@material-ui/core/IconButton';
import MenuIcon from '@material-ui/icons/Menu';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ChevronRightIcon from '@material-ui/icons/ChevronRight';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import InboxIcon from '@material-ui/icons/MoveToInbox';
import MailIcon from '@material-ui/icons/Mail';
import InfoOutlinedIcon from '@material-ui/icons/InfoOutlined';
import CallSplitIcon from '@material-ui/icons/CallSplit';
import CommentOutlinedIcon from '@material-ui/icons/CommentOutlined';
import BuildOutlinedIcon from '@material-ui/icons/BuildOutlined';
import AccountTreeOutlinedIcon from '@material-ui/icons/AccountTreeOutlined';
import { isOptionalCallExpression } from '@babel/types';
import CustomButton from './CustomButton';
import CustomTwoPieceLabelOpenNav from './CustomTwoPieceLabelOpenNav';
import CustomTwoPieceLabelClosedNav from './CustomTwoPieceLabelClosedNav';
import CreateOutlinedIcon from '@material-ui/icons/CreateOutlined';
import { CardMedia, SvgIcon } from '@material-ui/core';
import Feather from '../images/Feather.svg';
import Grid from "@material-ui/core/Grid";
import scrollToComponent from 'react-scroll-to-component';
import { Link } from "react-router-dom";

const drawerWidth = 474;
const drawerWidthClosed = 158;

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  appBarShift: {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  menuButton: {
    marginRight: 36,
  },
  hide: {
    display: 'none',
  },
  drawer: {
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
  },
  drawerOpen: {
    backgroundColor: '#103859',
    textAlign: 'center',
    color: '#ffffff',
    width: drawerWidth,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  drawerClose: {
    backgroundColor: '#103859',
    textAlign: 'center',
    color: '#ffffff',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: drawerWidthClosed
  },
  toolbar: {
    display: 'flex',
    //alignItems: 'left',
    justifyContent: 'flex-start',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing(3),
  },
  iconColors: {
    color: '#ffffff'
  },
  logo: {
    height: 46,
    width: 38,
  },
  centerContent: {
    alignItems: 'center'
  },
  leftAlignContent: {
    alignItems: 'left'
  },
  titleStyle: {
    fontFamily: 'Roboto',
    fontSize: '28px',
    fontWeight: '400',
    color: '#ffffff',
  },
}));

export default function SideNav(props) {
  const classes = useStyles();
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const xrefSeq = props.xref + " / " + props.seq;
  const jointNum = props.jointNum;
  const hull = props.hull;
  const drawingRev = props.drawing + " / " + props.rev;
  const nextJob = props.nextJob;

  const isOpenArrow = () =>{
    if(open){
        return (
                <div>
                <Toolbar>
                <IconButton className={classes.iconColors} onClick={handleDrawerClose}>
                <ChevronLeftIcon />
                </IconButton>
                <Link to="/Mobile_MUI_ERS/">
                <CardMedia className={classes.logo} image={Feather} component="svg"/>
                </Link>
                <Typography className={classes.titleStyle} align = "left">
                MOBILE ERS
                </Typography>
                </Toolbar>
                </div>);
    }
    else{
        return (
                <div>
                <Toolbar>
                <IconButton className={classes.iconColors} onClick={handleDrawerOpen}>
                <ChevronRightIcon />
                </IconButton>
                <Link to="/Mobile_MUI_ERS/">
                <CardMedia className={classes.logo} image={Feather} component="svg"/>
                </Link>
                </Toolbar>
                </div>
                );
    }
  };

  const isOpenLabels = () =>{
    if(open){
        return(
        <div>
        <CustomTwoPieceLabelOpenNav title = "XREF / SEQ" info = {xrefSeq}/>

        <CustomTwoPieceLabelOpenNav title = "JOINT" info = {jointNum}/>

        <CustomTwoPieceLabelOpenNav title = "HULL" info = {hull}/>

        <CustomTwoPieceLabelOpenNav title = "DRAWING / REV" info = {drawingRev}/>

        <CustomTwoPieceLabelOpenNav title = "NEXT JOB" info = {nextJob}/>
        </div>);
    }
    else{
        return(
            <div>
            <CustomTwoPieceLabelClosedNav title = "XREF / SEQ" info = {xrefSeq}/>
    
            <CustomTwoPieceLabelClosedNav title = "JOINT" info = {jointNum}/>
    
            <CustomTwoPieceLabelClosedNav title = "HULL" info = {hull}/>
    
            <CustomTwoPieceLabelClosedNav title = "DRAWING / REV" info = {drawingRev}/>
    
            <CustomTwoPieceLabelClosedNav title = "NEXT JOB" info = {nextJob}/>
            </div>);
    }
  }

  const isOpenButtons = () =>{
    if(open){
        return(
        <List>
          {['Important Info', 'Routings', 'Comments', 'Weld Procs', 'MECH-BCI'].map((text, index) => (
            <ListItem button key={text}>
              <ListItemIcon className={classes.iconColors}>{icons(index)}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
        );
    }
    else{
        return(
        <List>
          {['Important Info', 'Routings', 'Comments', 'Weld Procs', 'MECH-BCI'].map((text, index) => (
            <ListItem button key={text} button={false}>
              <IconButton className={classes.iconColors}>{icons(index)}</IconButton>
            </ListItem>
          ))}
        </List>
        );
    }


  }

  const icons = index =>{
    if(index === 0){
        return <InfoOutlinedIcon />;
    }
    if(index === 1){
        return <CallSplitIcon />;
    }
    if(index === 2){
        return <CommentOutlinedIcon />;
    }
    if(index === 3){
      return <AccountTreeOutlinedIcon />;
      }
    if(index === 4){
      return <BuildOutlinedIcon />;
    }
  }

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <div className={classes.root}>
      <Drawer
        variant="permanent"
        className={clsx(classes.drawer, {
          [classes.drawerOpen]: open,
          [classes.drawerClose]: !open,
        })}
        classes={{
          paper: clsx({
            [classes.drawerOpen]: open,
            [classes.drawerClose]: !open,
          }),
        }}
      >
        <div className={classes.toolbar}>
        {isOpenArrow()}
        </div>
        
        
        <Divider />
        
        <Grid container justify="center">
        {isOpenButtons()}
        </Grid>

        {isOpenLabels()}

      </Drawer>

    </div>
  );
}
