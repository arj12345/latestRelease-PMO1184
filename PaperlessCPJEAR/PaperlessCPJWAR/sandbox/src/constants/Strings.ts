export enum StorageKeys {
    ORIGIN_UI_STRETCH = "origin-ui-stretch",
    NAVIGATION_DRAWER_PINNED = 'navigation-drawer-pinned',
    DETAILS_DRAWER_PINNED = 'details-drawer-pinned',
    HOME_ERS_RECORD_ALERT = 'home-ers-record-alert',
    VIEW_ERS_RECORD_HISTORICAL_VIEW_ALERT = 'view-ers-record-historical-view-alert'
}

export enum AttachmentStatuses {
    ACTIVE = "ACTIVE",
    INACTIVE = "DEACTIVATED",
    DELETED = "DELETED"
}

export const Labels = {
    HOME_TITLE: "Home",
    MANAGE_OVERRIDES_TITLE: "Manage Overrides",
    SEARCH_RESULTS_TITLE: "Search Results",
    VIEW_ERS_RECORD_TITLE: 'View ERS Record',
    VIEW_ERS_RECORD_ROUTINGS: 'Routings',
    VIEW_ERS_RECORD_INFORMATION: 'Information',
    VIEW_ERS_RECORD_PROCEDURES: 'Procedures',
    VIEW_ERS_RECORD_ATTACHMENTS: 'Attachments'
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
    LEADL6: 'LEADL6'
};

export enum AdminActions {
    REWORK = "REWORK",
    EDITORIAL = "EDITORIAL",
    CUT_CHIT = "CUT_CHIT"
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

export const DEFAULT_ERROR_ALERT_MESSAGE = "Please try again in a few minutes. If this problem persists please contact Production" +
    " Support at (860) 433-LUNG for assistance";

export const SEARCH_ERROR_ALERT_TITLE = "Oops, no matches found!";
export const SEARCH_ERROR_ALERT_MESSAGE = "We couldn't find any records matching your entry. " +
                                          "Please ensure that the information you entered is correct and try again.";


export const NO_PROCEDURES_TITLE = "No Procedures!";
export const NO_PROCEDURES_MESSAGE = "This record type doesn't have Procedures associated with it.";

export const GENERIC_ERROR_ALERT_TITLE = "Oops, something went wrong!";
export const GENERIC_ERROR_ALERT_MESSAGE = "An error occurred while processing your request. " +
                                           "Please wait a few minutes and try again. " +
                                           "If this problem persists please contact Production Support " +
                                           "at (860) 433-LUNG for assistance.";

export const DISCARD_CHANGES_TITLE = "Discard Changes?";
export const DISCARD_CHANGES_MESSAGE = "You have made changes that will be lost if you navigate away from this page. " +
                                       "Are you sure you want to discard these changes?";

export const KICK_ATTACHMENT_TITLE = "Kick Attachment?";
export const KICK_ATTACHMENT_MESSAGE = "Kicked attachments are not deleted but are marked as invalid OQE. " +
                                       "They will continue to be accessible in the app. This action can't " +
                                       "be undone." ;

export const DELETE_ATTACHMENT_TITLE = "Delete Attachment?";
export const DELETE_ATTACHMENT_MESSAGE = "This will permanently delete the Attachment from the ERS record. " +
                                         "This action can't be undone.";
