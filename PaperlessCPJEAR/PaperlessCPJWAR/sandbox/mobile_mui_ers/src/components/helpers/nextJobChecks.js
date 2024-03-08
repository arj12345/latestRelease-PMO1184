import { JFP1, JFP2 } from "../../Constants";


//Checks on nextJob for JFP1 or JFP2 values.  Note that the nextJob returned from DB has extra white spaces 
// and needs to be trimmed for checks to work.
//CGOLDM-2006 added for P1 to funnel checks for hiding/showing PDF and Sequence Viewer FABS base on nextJob value.
export const jfpTypes = (nextJob) => {

  const nextJobTrimmed = nextJob && nextJob.trim();

  let jfpTypeCheck = false;  //default unless one of below conditions is true

  switch (nextJobTrimmed) {
    case JFP1:
      jfpTypeCheck = true;
      break;
    case JFP2:
      jfpTypeCheck = true;
      break;
    default:
      break;
  }

  return jfpTypeCheck;
}


