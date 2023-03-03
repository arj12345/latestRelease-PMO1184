

import { P1_FIT } from "../../../Constants";

// const SPECIAL_BUDDY_CHECK_LEADTRADE = "904";

//CGOLDM-2003  If leadTrade 904 for certain scenario we auto transition and open up Buddy Check Routing. 
//Function below will be used for disabling/hiding buddy check oqe question on POST TACK INSP routings

//3/3/23 Requirements changed to rules on LT904 to now hiding for all P1 NN cases except for when FIT sign OQEs are QP location and SHOP JOINT 
export const hideBuddyCheckOQE = (oqe, cpjSignatures) => {
  let hide = false;
  if (oqe.oqe === "BUDDY_CHECK_REQUIRED") {
    try {

      const fitSignature = cpjSignatures.filter(
        s =>
          s.signature.routingType === P1_FIT && (s.signature.signType === "S" || s.signature.signType === "P") &&
          s.signature.kicked !== "K"
      );

      const locationRecord = fitSignature[0] && fitSignature[0].oqesCollection.filter(f => f.name === "LOCATION");
      const locationValue = locationRecord && locationRecord[0].value
      const shipOrShopRecord = fitSignature[0] && fitSignature[0].oqesCollection.filter(f => f.name === "SHIP_SHOP");
      const shipOrShopValue = shipOrShopRecord && shipOrShopRecord[0].value

      if (locationValue !== "QP" || shipOrShopValue !== "SHOP JOINT") {
        hide = true;
      }
    }
    catch (e) {
      console.error(e)
    }
  }

  return hide;
};

//CGOLDM-2003  For P1, P2 routing POST TACK INSP and leadTrade 904 for certain scenario we auto transition and open up Buddy Check Routing. 
//Deprecated 3/3/23 based on old requirements on 904 leadTrade.
// export const checkForBuddyCheckTransition = (processType, routingType, condition, leadTrade) => {

//   let specialCondition = condition;

//   if ((processType === P1 || processType === P2)
//     && (routingType === P1_POSTTACK || routingType === P2_POSTTACK)
//     && leadTrade === SPECIAL_BUDDY_CHECK_LEADTRADE
//   ) {
//     specialCondition = BUDDY_CHECK_REQUIRED
//   }

//   return specialCondition;
// };
