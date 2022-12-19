
import {
  PLANNER,
  EQACPJ,
  EQACPJSIGN,
  NQCE_Review,
  POLY_SuperAdmin,
  POLY_Supervisor,
  POLY_Install,
  POLY_InspNQCI,
  LEAD_SuperAdmin,
  LEAD_Supervisor,
  LEAD_ROAssign,
  LEAD_LeadTrade,
  LEAD_InspNQCI,
  CPJ_U_CC,
} from "./TestAccounts";


//*************** SERVER AND CM BUSECTION *****************************/

export const BUILD_VERSION = "Q4B3412022v8.4.0";

export const ENABLE_DEBUG_LIVE_MODE = true;  // Should always be false and turned off prior to build for prod.

export const TURN_ON_SIGN_DRAWER_STOPS = true;  // Should always be true and only set to false to help in dev/stage testing

export const TURN_ON_KAFKA_NOTIFY_DETAILS = false;  // Should always be false in PROD to run kafka posts silently in background jobs.

// export const CREDS_LOCAL = null;
// export const CREDS_ERS = null;

export const CREDS_LOCAL = { auth: { username: "weblogic", password: "welcome1" } };
export const CREDS_ERS = EQACPJSIGN


  // `withCredentials` indicates whether or not cross-site Access-Control requests
  // should be made using credentials
export const PMI_CONFIG = EQACPJSIGN
// export const PMI_CONFIG = {withCredentials: true  } 

export const DEACTIVATE_ROUTINGS_SUMMARY = false;
export const DEACTIVATE_ROUTINGS_TIMELINE = false;

export const MOBILE_ERS_BASE = "/Mobile_ERS/rest";

export const SERVERDOMAIN = window.location.hostname.split('.')[0]
// const isDev = SERVERDOMAIN === 'localhost' || SERVERDOMAIN.indexOf('-dev') == (SERVERDOMAIN.length - 4)
// const isStage = SERVERDOMAIN.indexOf('-stg') == (SERVERDOMAIN.length - 4);

// export const EBDT_BASE = 'https://ebdtw-dev.ebnet.gdeb.com'        //DEV
// export const EBDT_BASE = 'https://ebdtw-stg.ebnet.gdeb.com'        //STAGE
// export const EBDT_BASE = 'https://ebdtw-prd.ebnet.gdeb.com'        //PROD
const getServer = () => {

  let serverURL = '';  //LOCAL Testing

  if (SERVERDOMAIN.includes("-prd")) {  //PROD
    serverURL = 'https://ebdtw-prd.ebnet.gdeb.com';
  }
  else if (SERVERDOMAIN.includes("-stg")) {   //STAGE
    serverURL = 'https://ebdtw-stg.ebnet.gdeb.com'
  }
  else if (SERVERDOMAIN.includes("-dev")) {  //DEV
    serverURL = 'https://ebdtw-dev.ebnet.gdeb.com'
  }

  return serverURL;
}

const getPMIServer = () => {

  let serverURL = '';  //LOCAL Testing

  if (SERVERDOMAIN.includes("-stg")) {   //STAGE
    serverURL = 'https://pmi-searchlight-stg.ipde.gdeb.com:7111'
  }
  else if (SERVERDOMAIN.includes("-dev")) {  //DEV
    serverURL = 'https://pmi-searchlight-dev.ipde.gdeb.com:7111'
  }
  else if (SERVERDOMAIN.includes("localhost")) {  //Localhost
  }
  else{  //PROD
    serverURL = 'https://pmi-searchlight.ipde.gdeb.com:7111';
  }

  return serverURL;
}

const getMediaQuery = () => {
  
}

export const EBDT_BASE = getServer();

export const PMI_BASE = getPMIServer();

//*************** SHARED STRUCTURAL, CPJ, POLY SECTION *****************************/

export const GDEB_ERROR_MESSAGE = "GDEB Security has prevented this document from opening.  Try Internet Explorer if using Google Chrome."
export const SHIPYARD_SP_22_01_URL = "https://ora.ebnet.gdeb.com/pls/APPL/!display.form/SSP_22.01_RevR.Draft.8_eb_081816.pdf?form_id=10003426885338&access_id=11290426920850&application_id=10101202541506"
export const MOBILE_ERS_TRAINING_GUIDE = "X:\\Eng.604\\Production_Apps\\Electronic_Desktop_Help\\Mobile ERS Web App Training Guide.pdf"

//Important States in defining Transition Routing
export const INITIAL_CPJ_ROUTING = "NOT ISSUED";
export const FINAL_CPJ_ROUTING = "COMPLETE";

//Represents certain types of OQES that can be defined in new SIGNATURE_OQES oqeType field.  
//More oqe types were added since original concept was introduced.  This makes it clear what each oqe record is.
// COLLECTION for parent and attachments are represented with "_COLLECTION" string in oqeType field.
export const NORMAL_OQE = "NORMAL";   //Original concept of one name/value pair oqe record.  Single entry record.
export const HIDDEN_OQE = "HIDDEN";   //Added during POLY/LEAD thickness calculations.  Dynamically calculated and stored but primarily hidden from UI areas
export const CHILD_OQE = "CHILD";     //Added during POLY/LEAD representing individual children oqe records of a given Parent collection oqe.


//*************** POLY SHIELDING SECTION *****************************/

//Shielding Poly and Lead process types
export const POLY = 'POLY';
export const LEAD = 'LEAD';
export const LEADF1 = 'LEADF1'
export const LEADP1 = 'LEADP1'
export const LEADL3 = 'LEADL3';
export const LEADC4 = 'LEADC4';
export const LEADF4 = 'LEADF4';
export const LEADB4 = 'LEADB4'
export const LEADL6 = 'LEADL6';

//Initial LEAD Routings
export const F1_INITIAL = "SHEET FAB RTI";
export const P1_INITIAL = "PIP SCRIBE LINE INSP";
export const L3_INITIAL = "SHT LAND RTI";
export const C4_INITIAL = "CAULK JS NQI FA";
export const F4_INITIAL = "CAULK JS VT INSP";
export const B4_INITIAL = "ROASSIGN"
export const L6_INITIAL = "FINAL DMG RTI";

//All LEAD Routings
export const SHEET_FAB_RTI_F1 = "SHEET FAB RTI"
export const SHEET_FAB_VT_INSP_F1 = "SHEET FAB VT INSP"
export const QA_NQC_REVIEW_F1 = "QA NQC REVIEW"

export const PIP_SCRIBE_LINE_INSP_P1 = "PIP SCRIBE LINE INSP"
export const ROASSIGN_P1 = "ROASSIGN"
export const PIP_TRADE_RTI_P1 = "PIP TRADE RTI"
export const PIP_VT_INSP_P1 = "PIP VT INSP"
export const PIP_UT_IV_INSP_P1 = "PIP UT IV INSP"

export const SHT_LAND_RTI_L3 = "SHT LAND RTI"
export const SHT_LAND_VT_INSP_L3 = "SHT LAND VT INSP"
export const QA_NQC_REVIEW_L3 = "QA NQC REVIEW"

export const CAULK_JS_NQI_FA_C4 = "CAULK JS NQI FA"
export const ROASSIGN_C4 = "ROASSIGN"
export const CAULK_JS_RTI_C4 = "CAULK JS RTI"
export const CAULK_JS_VT_INSP_C4 = "CAULK JS VT INSP"
export const QA_NQC_REVIEW_C4 = "QA NQC REVIEW"

export const CAULK_JS_VT_INSP_F4 = "CAULK JS VT INSP"
export const QA_NQC_REVIEW_F4 = "QA NQC REVIEW"

export const ROASSIGN_B4 = 'ROASSIGN'
export const BURN_JS_TFA_B4 = 'BURN JS TFA'
export const BURN_JS_RTI_B4 = 'BURN JS RTI'
export const BURN_JS_VT_UT_INSP_B4 = 'BURN JS VT UT INSP'
export const QA_NQC_REVIEW_B4 = 'QA NQC REVIEW'

export const FINAL_DMG_RTI_L6 = "FINAL DMG RTI"
export const FINAL_DMG_VT_INSP_L6 = "FINAL DMG VT INSP"
export const QA_NQC_REVIEW_L6 = "QA NQC REVIEW"
//POLY Routings
export const POLY_PRE = "PLY PRE";
export const POLY_LAYER = "PLY LAYER"
export const NQCI = "NQCI"
export const NQCE = "NQCE"  //Final POLY routing

//There should be only one POLY ERS routing when initialized through Mobile.  Important for Final Signoff of NQCE and mark ERS xref to SOLD.
export const POLY_INITIAL_ERS_ROUTING = "MOBILE POLY"
export const POLY_FINAL_ERS_ROUTING = "MOBILE POLY"

//*************** CPJ SECTION *****************************/
//CPJ Type Joints
export const P1 = 'P1'   //P1 Non Nuclear
export const P2 = 'P2'   //P2 Nuclear/Non Nuclear
export const P3 = 'P3'   //P3 Brazed
export const MECHANICAL = 'Mechanical'
export const NAVS = 'NAVS'

//Validations
export const PQS = "PQS";

export const OTHER = "Other"   //Currently representative of Structural XREFs.  Anything not considered CPJ (P1, P2), POLY or LEAD.

export const JFP1 = "JFP1"
export const JFP2 = "JFP2"
export const COMPLM = "COMPLM" //nextJob when a mobile xref is complete
export const BUTT_WELD = "WB"  //Used for special validation and oqes.  e.g.  Consumbable Insert only required on WB Joints.

// P1 routings as defined in the CPJ Routings Table. REFIT only occurs on sequence > 1
export const P1_REFIT = "REFIT";
export const P1_FIT = "FIT";
export const P1_CONSUMABLE_INSERT = "CONSUMABLE INSERT";
export const P1_PRETACK = "PRE-TACK INSP";
export const P1_GRADE_A = "GRADE A";
export const P1_TACK = "TACK";
export const P1_POSTTACK = "POST TACK INSP";
export const P1_BUDDYCHECK = "BUDDY CHECK";
export const P1_WELDROOT = "WELD ROOT";
export const P1_ROOT_NDT = "ROOT NDT";  //Formerly ROOT 5X VT
export const P1_ROOT_KICK_CORRECTED = "ROOT KICK CORRECTED";  
export const P1_WELDINT_OR_FINAL = "WELD INT OR FINAL";
export const P1_INT_LAYER_INSPECTION = "INT LAYER INSPECTION";
export const P1_INT_KICK_CORRECTED = "INT KICK CORRECTED";
export const P1_FINAL_LAYER_VT = "FINAL LAYER VT";
export const P1_FVT_KICK_CORRECTED = "FVT KICK CORRECTED";
export const P1_RT_SHOOTER = "RT SHOOTER";  
export const P1_RT_VIEWER = "RT VIEWER";  
export const P1_RT_KICK_CORRECTED = "RT KICK CORRECTED";
export const P1_RT_KICK_5XVT = "RT KICK 5XVT";
export const P1_FINAL_PT_MT_INSP = "FINAL PT MT INSP";
export const P1_PT_MT_KICK_CORRECTED = "PT MT KICK CORRECTED";
export const P1_RECORDS_REVIEW = "RECORDS REVIEW";
export const P1_FILE_RT_FILM_PACKS = "FILE RT FILM PACKS";

//P1 Special OQE checks
export const P1_WELD_ENG_REQ_OQE = "WELDING_ENGINEERING_REQUIRED";
export const P1_IS_CONSUMABLE_INSERT_COMPATIBLE = "CONS_INS_COMPATIBLE";

//P2 Joints currently contains one routing where SSP Work Activity PQS validation is needed.  FINAL NDT
//13 P2 routings as defined in the CPJ Routings Table.  4 are optional, REFIT only occurs on sequence > 1
export const P2_REFIT = "REFIT";
export const P2_FIT = "FIT";
export const P2_GRADE_A = "GRADE A";
export const P2_PRETACK = "PRE-TACK INSP";
export const P2_TACK = "TACK";
export const P2_POSTTACK = "POST TACK INSP";
export const P2_BUDDYCHECK = "BUDDY CHECK";
export const P2_WELDROOT = "WELD ROOT";
export const P2_ROOT_NDT = "ROOT NDT";  //Formerly ROOT 5X VT
export const P2_ROOT_UNSAT_CORRECTED = "ROOT UNSAT CORRECTED"  //Formerly REMOVE INDICATIONS;
export const P2_WELDINT_OR_FINAL = "WELD INT OR FINAL";
export const P2_FINAL_NDT = "FINAL NDT";
export const P2_UNSAT_CORRECTED = "UNSAT CORRECTED";


// Used for P2 Special Regular Kick scenarios.
export const KICK_TO_GRADE_A = "KICK_TO_GRADE_A";  //Special condition field for P2 TACK routing only where we state transition to GRADE A if valid. Must match condition in State Transition table.
export const KICK_TO_WELD_ROOT = "KICK_TO_WELD_ROOT";  //Special condition field for P2 ROOT NDT routing only where if one of the selected kick reasons is 20, 21, or 22 then we transition to WELD ROOT.
export const DO_NOT_CLEAR = "DO_NOT_CLEAR";        //Special condition field for P2 WELD INT OR FINAL routing where a kick signature is created but we leave the kicked signatures alone. Must match with value on executeSign service code.


//P1 and P2 Special OQE checks 
export const FIT_SHIP_SHOP = "SHIP_SHOP";
export const FIT_SHIP_WELD_OQE = "SHIP JOINT";
export const FIT_SHOP_WELD_OQE = "SHOP JOINT";
export const FIT_FRAME_COMP_LVL_CLOCK_OQE = "FRAME_COMP_LVL_CLOCK";

//P1 and P2 Special Condtion for transition from POST TACK to BUDDY CHECK ROUTINGS. 
//CGOLDM-2003 = auto transition to BUDDY CHECK if Lead Trade is 904 else ask user oqe question to determine special condition transition
export const BUDDY_CHECK_REQUIRED = "BUDDY_CHECK_REQUIRED";

//P2 Kafka Event Codes from KAFKA_CODES DB table
export const P2_REFIT_EVENT_CODE = "P2_REFIT_NOT_QUAL";
export const P2_FIT_EVENT_CODE = "P2_FIT_NOT_QUAL";
export const P2_PRETACK_EVENT_CODE = "P2_PRE_TACK_NOT_QUAL";
export const P2_TACK_EVENT_CODE = "P2_TACK_NOT_QUAL";
export const P2_POSTTACK_EVENT_CODE = "P2_POST_TACK_NOT_QUAL";
export const P2_WELDROOT_EVENT_CODE = "P2_WELD_ROOT_NOT_QUAL";
export const P2_ROOTNDT_EVENT_CODE = "P2_ROOT_NDT_NOT_QUAL";
export const P2_ROOT_UNSAT_CORRECTED_EVENT_CODE = "P2_ROOT_UNSAT_CORRECTED_NOT_QUAL";

//Common CSS Styles
export const DISABLED_COLOR = "#EBEBE4";  //default disabled font color