

import { BUDDY_CHECK_REQUIRED, P1, P2, P1_POSTTACK, P2_POSTTACK } from "../../../Constants";

const SPECIAL_BUDDY_CHECK_LEADTRADE = "904";

//CGOLDM-2003  If leadTrade 904 for certain scenario we auto transition and open up Buddy Check Routing. 
//Function below will be used for disabling/hiding buddy check oqe question on POST TACK INSP routings
export const notBuddyCheckSpecialCase = (oqe, leadTrade) => {

  let checkPassed = true;

  const condition = oqe.condition;

  if (condition === BUDDY_CHECK_REQUIRED && leadTrade === SPECIAL_BUDDY_CHECK_LEADTRADE) {
    checkPassed = false;
  }

  return checkPassed;
};

//CGOLDM-2003  For P1, P2 routing POST TACK INSP and leadTrade 904 for certain scenario we auto transition and open up Buddy Check Routing. 
export const checkForBuddyCheckTransition = (processType, routingType, condition, leadTrade) => {

  let specialCondition = condition;
  
  if ((processType === P1 || processType === P2)
  && (routingType === P1_POSTTACK || routingType === P2_POSTTACK)
  && leadTrade === SPECIAL_BUDDY_CHECK_LEADTRADE
  ) {
    specialCondition = BUDDY_CHECK_REQUIRED
  }
  
  return specialCondition;
};
