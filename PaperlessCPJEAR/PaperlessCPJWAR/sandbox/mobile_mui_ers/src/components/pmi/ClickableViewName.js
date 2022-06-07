import Container from "@material-ui/core/Container";
import Box from "@material-ui/core/Box";
import Tooltip from "@material-ui/core/Tooltip";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";

import Accordion from '@material-ui/core/Accordion';
import AccordionSummary from '@material-ui/core/AccordionSummary';
import AccordionDetails from '@material-ui/core/AccordionDetails';
import Typography from '@material-ui/core/Typography';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import ClickableImage from './ClickableImage';
import {PMI_BASE} from "../../Constants";

const useStyles = makeStyles(theme => ({
  root: {
    width: '100%',
    height: '100%',
  },
  heading: {
    // fontSize: theme.typography.pxToRem(15),
    fontWeight: "bold",
  },

}));

const ClickableViewName = ({count, viewName, disclosure, disclosreRev }) => {
  const classes = useStyles();

  // const toolTip = viewName && viewName + ` Double Click to open FullScreen.`;

  const rowTitle = `${count}.  ${viewName}`;

  const imageURL = `${PMI_BASE}/searchlight/api/v1/view/${viewName}/${disclosure}/${disclosreRev}/image`

  return (
    <div className={classes.root}>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Typography className={classes.heading}>{rowTitle}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          <ClickableImage url={imageURL} viewName={viewName} disclosure={disclosure} disclosreRev={disclosreRev} />

            {/* <ClickableImage url={imageURL} toolTip={toolTip} /> */}
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  );
};

export default ClickableViewName;
