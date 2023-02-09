

import { P1, P2, P2_ROOT_NDT } from "../../../Constants";
import notify, { ERROR } from "../../alerts/notifier";

//Check if any of the kick reasons are other and the kick reason other comments field was blank
export const emptyCommentOnOtherKickReason = (comment) => {
  let pass = false;
  const commentTrimmed = comment && comment.trim();  //Trim comment in case user typed in a bunch of spaces.
  if (commentTrimmed === "") {
    //Previously selected Kick Reasons before current selection is set.
    let kr1 = document.getElementById("KICKREASON1").value;
    let kr2 = document.getElementById("KICKREASON2").value;
    let kr3 = document.getElementById("KICKREASON3").value;

    if (kr1.includes("Other") || kr2.includes("Other") || kr3.includes("Other")) {
      pass = true;
    }
  }

  return pass;
}

//Check for special kick reason selections.
// 1.  On ROOT NDT check if user selected reasons 20 or 21 and notify message that special routing to WELD ROOT will happen.
//Originally used to Check on any kick reasons other (06)  and the kick reason other comments field was blank
export const checkKickReason = (selectedKickReason, currentRouting, signatureType) => {
  if (selectedKickReason && signatureType==="Kick") {
    
    const kickJSON = JSON.parse(selectedKickReason)
    const kickReason = kickJSON.reason;
    const kickOQE = kickJSON.oqe;

    if (kickReason.includes("20") || kickReason.includes("21")) {
      if (currentRouting === P2_ROOT_NDT) {
        notify(`Under Welded Kick Reason selected.  Next Routing will be WELD ROOT`)
      }
    }
  }
}