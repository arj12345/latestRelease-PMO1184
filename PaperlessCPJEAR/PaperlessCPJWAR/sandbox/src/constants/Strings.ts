export enum StorageKeys {
    ORIGIN_UI_STRETCH = "origin-ui-stretch",
    NAVIGATION_DRAWER_PINNED = 'navigation-drawer-pinned',
    DETAILS_DRAWER_PINNED = 'details-drawer-pinned',
    HOME_ERS_RECORD_ALERT = 'home-ers-record-alert',
    VIEW_ERS_RECORD_HISTORICAL_VIEW_ALERT = 'view-ers-record-historical-view-alert'
}

export enum AttachmentStatuses {
    ACTIVE = "ACTIVE",
    KICKED = "KICKED",
    DEACTIVATED = "DEACTIVATED",
    DELETED = "DELETED"
}

export const Labels = {
    HOME_TITLE: "Home",
    MANAGE_OVERRIDES_TITLE: "Manage Overrides",
    SEARCH_RESULTS_TITLE: "Search Results",
    VIEW_ERS_RECORD_TITLE: 'View ERS Record',
    VIEW_ERS_RECORD_ROUTINGS: 'Routings',
    VIEW_ERS_RECORD_SIGNATURES: 'Signatures',
    VIEW_ERS_RECORD_INFORMATION: 'Information',
    VIEW_ERS_RECORD_PROCEDURES: 'Procedures',
    VIEW_ERS_RECORD_ATTACHMENTS: 'Attachments',
    CORNERSTONE_TRAINING_REVIEW: 'Cornerstone Training Review'
};

export const PROCESS_TYPES = {
    OTHER: 'Other',
    P1:'P1',
    P2:'P2',
    P3:'P3',
    MECHANICAL:'Mechanical',
    NAVS:'NAVS',
    POLY:'POLY',
    LEAD:'LEAD',
    LEADF1: 'LEADF1',
    LEADP1: 'LEADP1',
    LEADL3: 'LEADL3',
    LEADC4: 'LEADC4',
    LEADF4: 'LEADF4',
    LEADB4: 'LEADB4',
    LEADL6: 'LEADL6',
    FLEXHOSE: 'FLEXHOSE',    //PMO-798 = FLEXHOSE BUILD 
    FLEXHOSEI: 'FLEXHOSEI'  //PMO-798 = FLEXHOSE INSTALL 
};

export enum AdminActions {
    REWORK = "REWORK",
    EDITORIAL = "EDITORIAL",
    CUT_CHIT = "CUT_CHIT"
}

export const KICK_MESSAGE_IDENTIFIERS = {
    EDITORIAL: "Editorial",
    REWORK: "Rework",
    CUT_CHIT: "CutChit",
}

export const PROCESS_DROP_DOWN_VALUES = [
    "1 - DESIGN",
    "2 - PLANNING",
    "3 - MATERIAL",
    "4 - MACHINING",
    "5 - WELD",
    "6 - RECORD ENTRY ERROR",
    "7 - FABRICATION ERROR",
    "8 - INSTALLATION ERROR",
    "9 - OTHER"
];

export const DEFICIENCY_DROP_DOWN_VALUES = [
    "A - ACCESS",
    "B - OFF LOCATION",
    "C - ORIENTATION",
    "D - FAIRNESS/ALIGNMENT",
    "E - CLEARANCE",
    "F - SEQUENCE",
    "G - DISTORTION",
    "H - SIZE",
    "I - TOLERANCE",
    "J - VIOLATE SOLD NDT",
    "K - TEST FAILURE",
    "L - LOST",
    "M - DAMAGED",
    "N - VENDOR/GFE",
    "O - OTHER"
];

export enum CornerstoneTrainingStatuses {
    EXPIRED = "Expired",
    FAILED = "Failed",
    INCOMPLETE = "Incomplete",
    INCOMPLETE_OVERDUE = "Incomplete, Overdue"
}

export const SEARCH_ERROR_ALERT_TITLE = "Oops, no matches found!";
export const SEARCH_ERROR_ALERT_MESSAGE = "We couldn't find any records matching your entry. " +
                                          "Please ensure that the information you entered is correct and try again.";


export const NO_PROCEDURES_TITLE = "No Procedures!";
export const NO_PROCEDURES_MESSAGE = "This record type doesn't have Procedures associated with it.";

export const DEFAULT_ERROR_ALERT_TITLE = "Oops, something went wrong!";
export const DEFAULT_ERROR_ALERT_MESSAGE = "An error occurred while processing your request. " +
                                           "Please wait a few minutes and try again. " +
                                           "If this problem persists please contact Production Support " +
                                           "at (860) 433-LUNG for assistance.";

export const DISCARD_CHANGES_TITLE = "Discard Changes?";
export const DISCARD_CHANGES_MESSAGE = "You have made changes that will be lost if you navigate away from this page. " +
                                       "Are you sure you want to discard these changes?";

export const KICK_ATTACHMENT_TITLE = "Disable Attachment?";
export const KICK_ATTACHMENT_MESSAGE = "Disabled attachments are not deleted but are marked as invalid OQE. " +
                                       "They will continue to be accessible in the app. This action can't " +
                                       "be undone." ;

export const DELETE_ATTACHMENT_TITLE = "Delete Attachment?";
export const DELETE_ATTACHMENT_MESSAGE = "This will permanently delete the Attachment from the ERS record. " +
                                         "This action can't be undone.";
export const SUCCESS_TITLE = "Success!";
export const SUCCESS_SIGNATURE_MESSAGE = "Your Signature has been submitted successfully.";

export const WARNINGS_TITLE = "We've noticed some issues!";
export const WARNINGS_MESSAGE = "Some of the OQE you entered doesn't match our records but won't prevent you from signing " +
                                "this record. Please review the following warning(s) and decide whether you would " +
                                "like to continue or cancel your submittal in order to correct them.";

export const ERROR_TITLE = "Error!";
export const ERROR_MESSAGE = "The following error(s) occurred while processing your request:"
                                      


   //  1.  TEXTFIELD (default)
    //  2.  BOOLEAN   - display radio button question with yes/no options.
    //  3.  DROPDOWN              - display question with list of dropdown choices that come from this record.  Entry must come from dropdown list.
    //  4.  DROPDOWN_ENTRY        - display question with list of dropdown choices that come from this record.  Entry can come from dropdown list or user entry.
    //  5.  BOOLEAN_SINGLE_ENTRY - display radio button yes/no option that will then enable/disable a TEXTFIELD ENTRY
    //  6.  BOOLEAN_MULTI_ENTRY - display radio button yes/no option that will then enable/disable multiple TEXTFIELD Entries that are grouped

export const NON_STRUCTURAL_OQE_TYPES = {
    ATTACHMENT:'ATTACHMENT',
    BOOLEAN:'BOOLEAN',
    BOOLEAN_SINGLE_ENTRY:'BOOLEAN_SINGLE_ENTRY',
    COLLECTION:'COLLECTION',
    DISPLAY:'DISPLAY',
    DROPDOWN:'DROPDOWN',
    DROPDOWN_ENTRY:'DROPDOWN_ENTRY',
    NUMBER:'NUMBER',
    TEXTFIELD:'TEXTFIELD',
    DATE:'DATE'
}



export const OQE_COLLECTIONS = {
    FILLERS_COLLECTION: "FILLERS_COLLECTION",
    RT_STATIONS_COLLECTION: "RT_STATIONS_COLLECTION",
    SHT_LAND_VT_COLLECTION: "SHT_LAND_VT_COLLECTION",
    FINAL_DMG_VT_COLLECTION: "SHT_LAND_VT_COLLECTION",
    SHEET_FAB_VT_INSP_COLLECTION: "SHT_LAND_VT_COLLECTION"
}

export const COMMENT_REQ_TYPE_ENTRY = "ENTRY";
export const COMMENT_REQ_TYPE_SELECT = "SELECT";

export const CONDITION_TYPE_REPLACE = "REPLACE";
export const CONDITION_TYPE_APPEND = "APPEND";
export const CONDITION_TYPE_FILTER = "FILTER";

export const LIST_ITEM_DELIMITER = ",";

//3 Types of RT used below
export const RT = "RT";
export const NOT_RT = "NOTRT";
export const RT4042 = "RT4042";

export const JFP1 = "JFP1";
export const JFP2 = "JFP2";
export const INITIAL_CPJ_ROUTING = "NOT ISSUED";
export const FINAL_CPJ_ROUTING = "COMPLETE";
export const COMPLM = "COMPLM"; //nextJob when a mobile xref is complete
export const BUTT_WELD = "WB";  //Used for special validation and oqes.  e.g.  Consumbable Insert only required on WB Joints.
export const RTFILE = "RTFILE";

// P1 routings as defined in the CPJ Routings Table. REFIT only occurs on sequence > 1
export const P1_REFIT = "REFIT";
export const P1_FIT = "FIT";
export const P1_CONSUMABLE_INSERT = "CONSUMABLE INSERT";
export const P1_PRETACK = "PRE-TACK INSP";
export const P1_GRADE_A = "GRADE A";
export const P1_TACK = "TACK";
export const P1_POSTTACK = "POST TACK INSP";
// export const P1_BUDDYCHECK = "BUDDY CHECK";
export const P1_WELDROOT = "WELD ROOT LAYER"; //PMO1184 Drop 3 - changed from WELD ROOT to WELD ROOT LAYER
export const P1_ROOT_NDT = "ROOT NDT";  //Formerly ROOT 5X VT
export const P1_ROOT_KICK_CORRECTED = "ROOT KICK REWORK";
export const P1_INT_LAYER_INSPECTION = "INT LAYER INSPECTION";
export const P1_INT_KICK_CORRECTED = "INT KICK REWORK";
export const P1_FINAL_LAYER_VT = "FINAL LAYER VT";
export const P1_FVT_KICK_CORRECTED = "FVT KICK REWORK";
export const P1_RT_SHOOTER = "RT SHOOTER";
export const P1_RT_VIEWER = "RT VIEWER";
export const P1_RT_KICK_CORRECTED = "RT KICK REWORK";
export const P1_RT_KICK_5XVT = "RT KICK 5XVT";
export const P1_FINAL_PT_MT_INSP = "FINAL PT MT INSP";
export const P1_PT_MT_KICK_CORRECTED = "PT MT KICK REWORK";
export const P1_RECORDS_REVIEW = "RECORDS REVIEW";
export const P1_FILE_RT_FILM_PACKS = "FILE RT FILM PACKS";

//P1 Special OQE checks
export const P1_WELD_ENG_REQ_OQE = "WELDING_ENGINEERING_REQUIRED";
export const P1_IS_CONSUMABLE_INSERT_COMPATIBLE = "CONS_INS_COMPATIBLE";
export const P1_NDT_PROCEDURE = "NDT_PROCEDURE";

//P1 Kafka Event Codes from KAFKA_CODES DB table
export const P1_REFIT_EVENT_CODE = "P1_REFIT_NOT_QUAL";
export const P1_FIT_EVENT_CODE = "P1_FIT_NOT_QUAL";
export const P1_PRETACK_EVENT_CODE = "P1_PRE_TACK_NOT_QUAL";
export const P1_TACK_EVENT_CODE = "P1_TACK_NOT_QUAL";
export const P1_POSTTACK_EVENT_CODE = "P1_POST_TACK_NOT_QUAL";
export const P1_WELDROOT_EVENT_CODE = "P1_WELD_ROOT_NOT_QUAL";
export const P1_ROOTNDT_EVENT_CODE = "P1_ROOT_NDT_NOT_QUAL";
export const P1_ROOT_KICK_CORRECTED_EVENT_CODE = "P1_ROOT_KICK_REWORK_NOT_QUAL";

//P2 Joints currently contains one routing where SSP Work Activity PQS validation is needed.  FINAL NDT
//13 P2 routings as defined in the CPJ Routings Table.  4 are optional, REFIT only occurs on sequence > 1
export const P2_REFIT = "REFIT";
export const P2_REFIT_BASE_MAT_5X_VT = "REFIT BASE MATERIAL 5XVT" //PMO1184 Drop 3 - added
export const P2_BASE_MAT_WELD_BUILD_UP = "BASE MATERIAL WELD BUILD-UP" //PMO1184 Drop 3 - added
export const P2_FIT = "FIT";
export const P2_GRADE_A = "GRADE A";
export const P2_PRETACK = "PRE-TACK INSP"; //PMO1184 Drop 3 - removed
export const P2_TACK = "TACK";
export const P2_POSTTACK = "POST TACK INSP"; //PMO1184 Drop 3 - removed
export const BUDDYCHECK = "BUDDY CHECK";
export const P2_WELD_ROOT_LAYER = "WELD ROOT LAYER"; //PMO1184 Drop 3 - changed from WELD ROOT to WELD ROOT LAYER
export const P2_ROOT_LAYER_5XVT = "ROOT LAYER 5XVT"; //PMO1184 Drop 3 - changed from ROOT NDT to ROOT LAYER 5XVT
export const P2_ROOT_UNSAT_CORRECTED = "ROOT UNSAT CORRECTED"  //Formerly REMOVE INDICATIONS; //PMO1184 Drop 3 - removed
export const WELDINT_OR_FINAL = "WELD INTERMEDIATE OR FINAL LAYER"; //PMO1184 Drop 3 - changed from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
export const P2_FINAL_LAYER_VT = "FINAL LAYER VT"; //PMO1184 Drop 3 - changed from FINAL NDT to FINAL LAYER VT
export const P2_UNSAT_CORRECTED = "UNSAT CORRECTED"; //PMO1184 Drop 3 - removed
export const P2_RECORDS_REVIEW = "RECORDS REVIEW" //PMO1184 Drop 3 - added
export const P2_CORRECT_RECORD = "CORRECT RECORD" //PMO1184 Drop 3 - added
export const NORMAL_OQE = "NORMAL";

//All LEAD Routings
export const SHEET_FAB_RTI_F1 = "SHEET FAB RTI"
export const SHEET_FAB_VT_INSP_F1 = "SHEET FAB VT INSP"
export const QA_NQC_REVIEW_F1 = "QA NQC REVIEW"

export const PIP_SCRIBE_LINE_INSP_P1 = "PIP SCRIBE LINE INSP"
export const PIP_TRADE_RTI_P1 = "PIP TRADE RTI"
export const PIP_VT_INSP_P1 = "PIP VT INSP"
export const PIP_IV_INSP_P1 = "PIP IV INSP"
export const PIP_UT_INSP_P1 = "PIP UT INSP"

export const SHT_LAND_RTI_L3 = "SHT LAND RTI"
export const SHT_LAND_VT_INSP_L3 = "SHT LAND VT INSP"
export const QA_NQC_REVIEW_L3 = "QA NQC REVIEW"

export const CAULK_JS_NQI_FA_C4 = "CAULK JS NQI FA"
export const ROASSIGN = "ROASSIGN"
export const CAULK_JS_RTI_C4 = "CAULK JS RTI"
export const CAULK_JS_VT_INSP_C4_F4 = "CAULK JS VT INSP"
export const QA_NQC_REVIEW_C4 = "QA NQC REVIEW"

export const CAULK_JS_VT_INSP_F4 = "CAULK JS VT INSP"
export const QA_NQC_REVIEW_F4 = "QA NQC REVIEW"

export const BURN_JS_TFA_B4 = 'BURN JS TFA'
export const BURN_JS_RTI_B4 = 'BURN JS RTI'
export const BURN_JS_UT_INSP_B4 = 'BURN JS UT INSP'
export const BURN_JS_VT_INSP = "BURN JS VT INSP"
export const BURN_JS_IV_INSP = "BURN JS IV INSP"
export const QA_NQC_REVIEW_B4 = 'QA NQC REVIEW'

export const FINAL_DMG_RTI_L6 = "FINAL DMG RTI"
export const FINAL_DMG_VT_INSP_L6 = "FINAL DMG VT INSP"
export const QA_NQC_REVIEW_L6 = "QA NQC REVIEW"
//POLY Routings
export const POLY_PRE = "PLY PRE";
export const POLY_LAYER = "PLY LAYER"
export const POLY_CHECK = "PLY CHECK"
export const NQCI = "NQCI"
export const NQCE = "NQCE"  //Final POLY routing

//FLEXHOSE Routings
export const NON_WELD = "NONWELD"
export const NON_WELD_INSPECTION = "NON WELD INSPECTION"
export const QA_NQC_REVIEW_FLEX_HOSE = "QA NQC REVIEW"
//FLEXHOSE Routings needed on DXC side for Admin Update Rework.  TODO: check with DXC why this is different than sign routing names?
export const AUR_NON_WELD = "NON WELD"
export const AUR_NON_WELD_INSPECTION = "NON WELD INSPECTION"
export const AUR_QA_NQC_REVIEW_FLEX_HOSE = "QA/NQC REVIEW"

//There should be only one POLY ERS routing when initialized through Mobile.  Important for Final Signoff of NQCE and mark ERS xref to SOLD.
export const POLY_INITIAL_ERS_ROUTING = "MOBILE POLY"
export const POLY_FINAL_ERS_ROUTING = "MOBILE POLY"

// Used for P2 Special Regular Kick scenarios.
export const KICK_TO_GRADE_A = "KICK_TO_GRADE_A";  //Special condition field for P2 TACK routing only where we state transition to GRADE A if valid. Must match condition in State Transition table.
export const KICK_TO_WELD_ROOT = "KICK_TO_WELD_ROOT";  //Special condition field for P2 ROOT NDT routing only where if one of the selected kick reasons is 20, 21, or 22 then we transition to WELD ROOT.
export const DO_NOT_CLEAR = "DO_NOT_CLEAR";        //Special condition field for P2 WELD INT OR FINAL routing where a kick signature is created but we leave the kicked signatures alone. Must match with value on executeSign service code.

export const NOT_NEW_MATERIAL = "NOT_NEW_MATERIAL"; //PMO-1184 Drop 3 - Special condition on REFIT where if either material 1 OR material 2 have new material selected as NO. We hit this condition and go to REFIT BASE MATERIAL 5XVT instead of FIT (applies to P1 and P2)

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

export const KICK_IDENTIFIER = "KICKREASON";   //All CPJ routings include 3 Kick Reason OQEs that all starts with KICKREASON in oqe ID.
export const KICK_ONLY = "KICKONLY";
export const ALL_SIGN_TYPES = "SIGN_PARTIAL_KICK";


export const CORRECTION_FACTOR_VALUES = [
    {label:"N/A", value:1},
    {label:"0.62", value:0.62},
    {label:"0.65", value:0.65}
]

export const AUTHORIZATION_TABLE_WP_VALIDATION = {
    WELDER_QUALIFIED: 'WELDER_QUALIFIED',   //TACK and WELD ROOT
    REFIT_SELECTED_TECH_SHEET_QUALIFIED: 'REFIT_TECH_SHEET_QUALIFIED',  //REFIT
    SELECTED_TECH_SHEET_QUALIFIED: 'SELECTED_TECH_SHEET_QUALIFIED',  //ROOT NDT
    ROOT_CORRECTED_SELECTABLE_TECH_SHEET_QUALIFIED: 'ROOT_CORRECTED_TECH_SHEET_QUALIFIED',  //ROOT UNSAT CORRECTED and ROOT KICK CORRECTED
    ALL_SELECTABLE_TECH_SHEET_QUALIFIED: "ALL_SELECTABLE_TECH_SHEET_QUALIFIED" //Generic Configuration for when all selectable technique sheets need to be validated
}

export const AUTHORIZATION_TABLE_MIC_VALIDATION = {
    MIC: "MIC",
    MIC_COLLECTION: "MIC_COLLECTION"
}

export const WARNING_KEYS = {
    MIC: (partNumber?: string)=> `Mic Warning ${partNumber || ""}`,
    MIC_COLLECTION: (collectionCount: string)=> `Mic Warning Collection ${collectionCount}`,
    TEMPERATURE_WARNING: (oqeName: string)=> `Temp Warning ${oqeName}`
}


export enum Drawers {
    REWORK = "REWORK",
    EDITORIAL = "EDITORIAL",
    CUT_CHIT = "CUT_CHIT",
    SIGN = "SIGN",
    NONE = ""
}

export const ERS_FINAL_SOLD_DATE = 'ERS_FINAL_SOLD_DATE';

export const HIDDEN_OQE = "HIDDEN";

//CGOLDM-2499 - Special conditional checks for Backgouge structural routing sign that keys off of signers OQE answers by signer.
export const NORMAL_CONDITIONS = "NORMAL_CONDITIONS";
export const SUBMIT_DISABLE_BG = "SUBMIT_DISABLE_BG";
export const SUBMIT_ENABLE_BG = "SUBMIT_ENABLE_BG";

//CGOLDM-2500 - Mobile ERS - Conditional Applicable procedure and penetrant type and penetrant manufacturer
export const STRUCT_APPLICABLE_PROCEDURE = "S10-MT-PT-APPLIC-PROCED";
export const STRUCT_PENETRANT_MANUFACTURER = "S10-PENETRANT-MFG";
export const STRUCT_PENETRANT_TYPE = "S10-PENETRANT-TYPE";
export const OTHER_VALUE = "OTHER_MUST_HAVE_VALUE";  //Other applicable procedure is selected a child oqe value must be specified.

export const BI_METALLIC_TECH_SHEETS=["Y09A02","Y09H01","Y09H05","Y10H01","Y10F01","Y10F02","YD6E01","YD6E02","YD6H05","YE0E02","YE0H03","YE0H04","YE6E02","YE6H04","YE6H05","YE6H06","YE7E01","YE7E02","YE7E03","YE7H01","YE7H02","YE7H03","YE7H05","YE7H06"]