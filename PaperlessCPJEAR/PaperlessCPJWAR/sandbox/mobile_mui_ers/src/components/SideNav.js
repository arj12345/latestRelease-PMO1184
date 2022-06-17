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
import CustomButton from '../components/customShared/CustomButton';
import CustomTwoPieceLabelOpenNav from '../components/customShared/CustomTwoPieceLabelOpenNav';
import CustomTwoPieceLabelClosedNav from '../components/customShared/CustomTwoPieceLabelClosedNav';
import CreateOutlinedIcon from '@material-ui/icons/CreateOutlined';
import { CardMedia, SvgIcon, Box } from '@material-ui/core';
import Feather from '../images/Feather.svg';
import Grid from "@material-ui/core/Grid";
import scrollToComponent from 'react-scroll-to-component';
import { Link } from "react-router-dom";
import HelpERS from "./HelpERS";
import Tooltip from "@material-ui/core/Tooltip";
import { P2, POLY, P1 } from "../Constants"
import { allLEADTypes } from "../components/helpers/processTypeCheck"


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
    overflowX: 'hidden',
    lineHeight: '2.55'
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
    // justifyContent: 'flex-start',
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
    height: "2.5rem",
    width: "2rem",
  },
  centerContent: {
    alignItems: 'center'
  },
  leftAlignContent: {
    alignItems: 'left'
  },
  titleStyle: {
    fontFamily: 'Roboto',
    fontSize: '1.5rem',
    fontWeight: '400',
    color: '#ffffff',
    textAlign: 'center'
  },
  helpAlign: {
    //alignSelf: 'flex-end'
  }
}));

export default function SideNav(props) {
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const xrefSeq = props.xref + " / " + props.seq;
  const jointNum = props.jointNum;
  const hull = props.hull;
  const drawingRev = props.drawing + " / " + props.rev;
  const nextJob = props.nextJob;
  const commentsRef = props.commentsRef;
  const infoRef = props.infoRef;
  const routingsRef = props.routingsRef;
  const weldProceduresRef = props.weldProceduresRef;
  const thicknessSummaryRef = props.thicknessSummaryRef;
  const mechJointRef = props.mechJointRef;
  const processType = props.processType;
  const currentRouting = props.currentRouting;
  const currentLayer = props.currentLayer;
  const info = props.info
  const workOrder = info ? info.order : ""



  const isOpenArrow = () => {
    if (open) {
      return (
        <div>
          <Toolbar>
            <Tooltip title="Collapse" placement="bottom">
              <IconButton className={classes.iconColors} onClick={handleDrawerClose}>
                <ChevronLeftIcon />
              </IconButton>
            </Tooltip>
            <Link to="/Mobile_ERS/">
              <CardMedia className={classes.logo} image={Feather} component="svg" />
            </Link>
            <Typography className={classes.titleStyle} align="left">
              MOBILE ERS
                </Typography>
            <div className={classes.helpAlign}>
              <HelpERS />
            </div>
          </Toolbar>
        </div>);
    }
    else {
      return (
        <div>
          <Toolbar>
            <Tooltip title="Expand" placement="bottom">
              <IconButton className={classes.iconColors} onClick={handleDrawerOpen}>
                <ChevronRightIcon />
              </IconButton>
            </Tooltip>
            <Link to="/Mobile_ERS/">
              <CardMedia className={classes.logo} image={Feather} component="svg" />
            </Link>
          </Toolbar>
        </div>
      );
    }
  };



  const isOpenLabels = () => {
    if (open) {
      if (processType === P2 || processType === P1) {
        if (currentRouting === "WELD INT OR FINAL") {
          return (
            <div>
              <CustomTwoPieceLabelClosedNav title="XREF / SEQ" info={xrefSeq} />
              <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />

              <CustomTwoPieceLabelClosedNav title="JOINT" info={jointNum} />

              <CustomTwoPieceLabelClosedNav title="HULL" info={hull} />

              <CustomTwoPieceLabelClosedNav title="DRAWING / REV" info={drawingRev} />

              <CustomTwoPieceLabelClosedNav title="CURRENT ROUTING" info={currentRouting} />

              <CustomTwoPieceLabelClosedNav title="CURRENT WELD LAYER" info={currentLayer} />
            </div>);
        }
        else {
          return (
            <div>
              <CustomTwoPieceLabelClosedNav title="XREF / SEQ" info={xrefSeq} />
              <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />

              <CustomTwoPieceLabelClosedNav title="JOINT" info={jointNum} />

              <CustomTwoPieceLabelClosedNav title="HULL" info={hull} />

              <CustomTwoPieceLabelClosedNav title="DRAWING / REV" info={drawingRev} />

              <CustomTwoPieceLabelClosedNav title="CURRENT ROUTING" info={currentRouting} />
            </div>);
        }
      }
      else {
        return (
          <div>
            <CustomTwoPieceLabelOpenNav title="XREF / SEQ" info={xrefSeq} />
            <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />

            <CustomTwoPieceLabelOpenNav title="JOINT" info={jointNum} />

            <CustomTwoPieceLabelOpenNav title="HULL" info={hull} />

            <CustomTwoPieceLabelOpenNav title="DRAWING / REV" info={drawingRev} />

            <CustomTwoPieceLabelOpenNav title="NEXT JOB" info={nextJob} />
          </div>);
      }
    }
    else {
      if (processType === P2 || processType === P1) {
        if (currentRouting === "WELD INT OR FINAL") {
          return (
            <div>
              <CustomTwoPieceLabelClosedNav title="XREF / SEQ" info={xrefSeq} />
              <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />

              <CustomTwoPieceLabelClosedNav title="JOINT" info={jointNum} />

              <CustomTwoPieceLabelClosedNav title="HULL" info={hull} />

              <CustomTwoPieceLabelClosedNav title="DRAWING / REV" info={drawingRev} />

              <CustomTwoPieceLabelClosedNav title="CURRENT ROUTING" info={currentRouting} />

              <CustomTwoPieceLabelClosedNav title="CURRENT WELD LAYER" info={currentLayer} />
            </div>);
        }
        else {
          return (
            <div>
              <CustomTwoPieceLabelClosedNav title="XREF / SEQ" info={xrefSeq} />
              <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />

              <CustomTwoPieceLabelClosedNav title="JOINT" info={jointNum} />

              <CustomTwoPieceLabelClosedNav title="HULL" info={hull} />

              <CustomTwoPieceLabelClosedNav title="DRAWING / REV" info={drawingRev} />

              <CustomTwoPieceLabelClosedNav title="CURRENT ROUTING" info={currentRouting} />
            </div>);
        }
      }
      else if ((processType === POLY)) {
        if (currentRouting === "PLY LAYER" || currentRouting === "PLY CHECK") {
          return (
            <div>
              <CustomTwoPieceLabelClosedNav title="XREF / SEQ" info={xrefSeq} />
              <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />

              <CustomTwoPieceLabelClosedNav title="JOINT" info={jointNum} />

              <CustomTwoPieceLabelClosedNav title="HULL" info={hull} />

              <CustomTwoPieceLabelClosedNav title="DRAWING / REV" info={drawingRev} />

              <CustomTwoPieceLabelClosedNav title="CURRENT ROUTING" info={currentRouting} />

              <CustomTwoPieceLabelClosedNav title="CURRENT LAYER" info={currentLayer} />

              <CustomTwoPieceLabelClosedNav title="WORK ORDER" info={workOrder} />

            </div>);
        }
        else {
          return (
            <div>
              <CustomTwoPieceLabelClosedNav title="XREF / SEQ" info={xrefSeq} />
              <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />

              <CustomTwoPieceLabelClosedNav title="JOINT" info={jointNum} />

              <CustomTwoPieceLabelClosedNav title="HULL" info={hull} />

              <CustomTwoPieceLabelClosedNav title="DRAWING / REV" info={drawingRev} />

              <CustomTwoPieceLabelClosedNav title="CURRENT ROUTING" info={currentRouting} />

              <CustomTwoPieceLabelClosedNav title="WORK ORDER" info={workOrder} />

            </div>);
        }
      }
      else {
        return (
          <div>
            <CustomTwoPieceLabelClosedNav title="XREF / SEQ" info={xrefSeq} />
            <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />

            <CustomTwoPieceLabelClosedNav title="JOINT" info={jointNum} />

            <CustomTwoPieceLabelClosedNav title="HULL" info={hull} />

            <CustomTwoPieceLabelClosedNav title="DRAWING / REV" info={drawingRev} />

            <CustomTwoPieceLabelClosedNav title="NEXT JOB" info={nextJob} />
          </div>);
      }
    }
  }

  const listButtonsClosed = (index) => {
    if (processType === P2 || processType === P1 || processType === "Other") {
      if (index === 0) {
        return (
          <Tooltip title="Info" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(infoRef.current, { align: 'top' })}>
              <InfoOutlinedIcon />
            </IconButton>
          </Tooltip>
        );
      }
      if (index === 1) {
        return (
          <Tooltip title="Routing" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(routingsRef.current, { align: 'top' })}>
              <CallSplitIcon />
            </IconButton>
          </Tooltip>
        );
      }
      if (index === 2) {
        return (
          <Tooltip title="Comments" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(commentsRef.current, { align: 'top' })}>
              <CommentOutlinedIcon />
            </IconButton>
          </Tooltip>
        );
      }
      if (index === 3) {
        return (
          <Tooltip title="Weld Procs" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(weldProceduresRef.current, { align: 'top' })}>
              <AccountTreeOutlinedIcon />
            </IconButton>
          </Tooltip>
        );
      }
      if (index === 4) {
        return (
          <Tooltip title="Mech Joint" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(mechJointRef.current, { align: 'top' })}>
              <BuildOutlinedIcon />
            </IconButton>
          </Tooltip>
        );
      }
    }
    else if (processType === POLY || allLEADTypes(processType)) {
      if (index === 0) {
        return (
          <Tooltip title="Info" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(infoRef.current, { align: 'top' })}>
              <InfoOutlinedIcon />
            </IconButton>
          </Tooltip>
        );
      }
      if (index === 1) {
        return (
          <Tooltip title="Routing" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(routingsRef.current, { align: 'top' })}>
              <CallSplitIcon />
            </IconButton>
          </Tooltip>
        );
      }
      if (index === 2) {
        return (
          <Tooltip title="Comments" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(commentsRef.current, { align: 'top' })}>
              <CommentOutlinedIcon />
            </IconButton>
          </Tooltip>
        );
      }
      if (index === 3) {
        return (
          <Tooltip title="Thickness Summary" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(thicknessSummaryRef.current, { align: 'top' })}>
              <AccountTreeOutlinedIcon />
            </IconButton>
          </Tooltip>
        );
      }
      if (index === 4) {
        return (
          <Tooltip title="Mech Joint" placement="right">
            <IconButton className={classes.iconColors} onClick={() => scrollToComponent(mechJointRef.current, { align: 'top' })}>
              <BuildOutlinedIcon />
            </IconButton>
          </Tooltip>
        );
      }
    }

  }

  const listButtonsOpen = (text, index) => {
    if (processType === P2 || processType === P1 || processType === "Other") {
      if (index === 0) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(infoRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <InfoOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
      if (index === 1) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(routingsRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <CallSplitIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
      if (index === 2) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(commentsRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <CommentOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
      if (index === 3) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(weldProceduresRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <AccountTreeOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
      if (index === 4) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(mechJointRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <BuildOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
    }
    else if (processType === POLY || allLEADTypes(processType)) {
      if (index === 0) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(infoRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <InfoOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
      if (index === 1) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(routingsRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <CallSplitIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
      if (index === 2) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(commentsRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <CommentOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
      if (index === 3) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(thicknessSummaryRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <AccountTreeOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
      if (index === 4) {
        return (
          <ListItem button key={text} onClick={() => scrollToComponent(mechJointRef.current, { align: 'top' })}>
            <ListItemIcon className={classes.iconColors}>
              <BuildOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        );
      }
    }

  }

  const isOpenButtons = () => {
    if (open) {
      // Only make list with 4 buttons if no Mech-BCI
      if (props.mechJoint) {
        return (
          <List>
            {['Important Info', 'Routings', 'Comments', 'Weld Procs', 'MECH-BCI'].map((text, index) => (
              <div>
                {listButtonsOpen(text, index)}
              </div>
            ))}
          </List>
        );
      }
      else {
        if (processType === P2 || processType === P1 || processType === "Other") {
          return (
            <List>
              {['Important Info', 'Routings', 'Comments', 'Weld Procs'].map((text, index) => (
                <div>
                  {listButtonsOpen(text, index)}
                </div>
              ))}
            </List>
          );
        }
        else if (processType === POLY) {
          return (
            <List>
              {['Important Info', 'Routings', 'Comments', 'Thickness Summary'].map((text, index) => (
                <div>
                  {listButtonsOpen(text, index)}
                </div>
              ))}
            </List>
          );
        }
        else if (allLEADTypes(processType)) {
          return (
            <List>
              {['Important Info', 'Routings', 'Comments'].map((text, index) => (
                <div>
                  {listButtonsOpen(text, index)}
                </div>
              ))}
            </List>
          );
        }

      }
    }
    else {
      if (props.mechJoint) {
        return (
          <List>
            {['Important Info', 'Routings', 'Comments', 'Weld Procs', 'MECH-BCI'].map((text, index) => (
              <ListItem button key={text} button={false}>
                {listButtonsClosed(index)}
              </ListItem>
            ))}
          </List>
        );
      }
      else {
        if (processType === P2 || processType === P1 || processType === "Other") {
          return (
            <List>
              {['Important Info', 'Routings', 'Comments', 'Weld Procs'].map((text, index) => (
                <ListItem button key={text} button={false}>
                  {listButtonsClosed(index)}
                </ListItem>
              ))}
            </List>
          );
        }
        else if (processType === POLY) {
          return (
            <List>
              {['Important Info', 'Routings', 'Comments', 'Thickness Summary'].map((text, index) => (
                <ListItem button key={text} button={false}>
                  {listButtonsClosed(index)}
                </ListItem>
              ))}
            </List>
          );
        }
        else if (allLEADTypes(processType)) {
          return (
            <List>
              {['Important Info', 'Routings', 'Comments'].map((text, index) => (
                <ListItem button key={text} button={false}>
                  {listButtonsClosed(index)}
                </ListItem>
              ))}
            </List>
          );
        }

      }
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


        <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />

        <Grid container justifyContent="center">
          {isOpenButtons()}
        </Grid>
        <Box borderTop={1} style={{ color: "#ffffff", opacity: "0.24" }} />
        {isOpenLabels()}

      </Drawer>

    </div>
  );
}
