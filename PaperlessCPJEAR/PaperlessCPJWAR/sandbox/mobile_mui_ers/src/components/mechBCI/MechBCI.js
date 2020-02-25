import Box from "@material-ui/core/Box";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import Grid from "@material-ui/core/Grid";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import InfoOutlined from "@material-ui/icons/InfoOutlined";
import React from "react";
import CustomLabelDataRow from "../customShared/CustomLabelDataRow";
import { makeStyles, useTheme } from '@material-ui/core/styles';
import BuildOutlinedIcon from '@material-ui/icons/BuildOutlined';

const useStyles = makeStyles(theme => ({ 
  bannerStyle: {
    backgroundColor: '#103859',
    color: 'white', 
    marginTop: '10px'
  },
  iconColor: {
    color: 'white'
  }
}));

export default function mechBCI(props){
    const classes = useStyles();

    const { mechJoint } = props;

    if (mechJoint) {
      return (
        <>
            <ExpansionPanel defaultExpanded style={{ marginTop: "10px" }}> 
              <ExpansionPanelSummary
                expandIcon={<ExpandMoreIcon style={{ color: "white" }}/>}
                style={{ backgroundColor: "#103859", color: "white" }}
              >
                <BuildOutlinedIcon style={{ marginRight: "10px" }} />
                <Typography variant="h6" >MECH-BCI</Typography>
              </ExpansionPanelSummary>

              <Grid container direction="row">
                <Box p={1}>
                  <CustomLabelDataRow label="Joint Discipline" labelData={mechJoint.jointDiscipline}/>
                  <CustomLabelDataRow label="Torque" labelData={mechJoint.torque}/>
                  <CustomLabelDataRow label="Joint Ship Section" labelData={mechJoint.jointShipSection}/>
                  <CustomLabelDataRow label="Joint MIC Level" labelData={mechJoint.jointMicLevel}/>
                  <CustomLabelDataRow label="TC Joint Type" labelData={mechJoint.tcJointType}/>
                  <CustomLabelDataRow label="Fastener Lubricant" labelData={mechJoint.fastenerLubricant}/>
                  <CustomLabelDataRow label="O-Ring Lubricant" labelData={mechJoint.oRingLubricant}/>
                  <CustomLabelDataRow label="Anaerobic Comp" labelData={mechJoint.anaerobicComp}/>
                  <CustomLabelDataRow label="Ext. Thread Fastener" labelData={mechJoint.extThreadMember}/>
                  <CustomLabelDataRow label="Ext. Thread Fastener Quantity" labelData={mechJoint.extThreadMemberQty} />
                  <CustomLabelDataRow label="Int. Thread Fastener 1" labelData={mechJoint.intThreadMember1} />
                  <CustomLabelDataRow label="Int. Thread Fastener 1 Quantity" labelData={mechJoint.intThreadMember1Qty} />
                  <CustomLabelDataRow label="Int. Thread Fastener 2" labelData={mechJoint.intThreadMember2} />
                  <CustomLabelDataRow label="Int. Thread Fastener 2 Quantity" labelData={mechJoint.intThreadMember2Qty} />
                  <CustomLabelDataRow label="Stud Standout MIN" labelData={mechJoint.studStandoutMin}/>
                  <CustomLabelDataRow label="Stud Standout MAX" labelData={mechJoint.studStandoutMax} />
                  <CustomLabelDataRow label="Thread Protrusion 1" labelData={mechJoint.threadProtusion1}/>
                </Box>
                <Box p={1}>
                  <CustomLabelDataRow label="REQD Torque MIN" labelData={mechJoint.reqdTorqueMin} />
                  <CustomLabelDataRow label="REQD Torque MAX" labelData={mechJoint.reqdTorqueMax}/>
                  <CustomLabelDataRow label="REQD Torque UM" labelData={mechJoint.reqdTorqueUm}/>
                  <CustomLabelDataRow label="Kitted Part 1 DYPN" labelData={mechJoint.kittedPart1Dypn}/>
                  <CustomLabelDataRow label="Kitted Part 2 DYPN" labelData={mechJoint.kittedPart2Dypn} />
                  <CustomLabelDataRow label="Kitted Part 3 DYPN" labelData={mechJoint.kittedPart3Dypn} />
                  <CustomLabelDataRow label="Kitted Part 4 DYPN" labelData={mechJoint.kittedPart4Dypn} />
                  <CustomLabelDataRow label="Kitted Part 5 DYPN" labelData={mechJoint.kittedPart5Dypn} />
                  <CustomLabelDataRow label="Kitted Part 6 DYPN" labelData={mechJoint.kittedPart6Dypn} />
                  <CustomLabelDataRow label="Kitted Part 7 DYPN" labelData={mechJoint.kittedPart7Dypn} />
                  <CustomLabelDataRow label="Kitted Part 8 DYPN" labelData={mechJoint.kittedPart8Dypn} />
                  <CustomLabelDataRow label="Kitted Part 9 DYPN" labelData={mechJoint.kittedPart9Dypn} />
                  <CustomLabelDataRow label="Kitted Part 10 DYPN" labelData={mechJoint.kittedPart10Dypn} />
                  <CustomLabelDataRow label="Kitted Part 11 DYPN" labelData={mechJoint.kittedPart11Dypn} />
                  <CustomLabelDataRow label="Kitted Part 12 DYPN" labelData={mechJoint.kittedPart12Dypn} />
                  <CustomLabelDataRow label="Additional Requirements" labelData={mechJoint.addReqmts} />
                  <CustomLabelDataRow label="Bolting Sequence" labelData={mechJoint.boltingSequence} />
                </Box>
              </Grid>
            </ExpansionPanel>
        </>
      );
    } else {
      return (null);
    }
}