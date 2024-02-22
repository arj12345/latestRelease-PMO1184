export enum StorageKeys {
    ORIGIN_UI_STRETCH = "origin-ui-stretch",
    NAVIGATION_DRAWER_PINNED = 'navigation-drawer-pinned',
    DETAILS_DRAWER_PINNED = 'details-drawer-pinned',
    HOME_ERS_RECORD_ALERT = 'home-ers-record-alert',
    VIEW_ERS_RECORD_HISTORICAL_VIEW_ALERT = 'view-ers-record-historical-view-alert'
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

export const DEFAULT_ERROR_ALERT_MESSAGE = "Please try again in a few minutes. If this problem persists please contact Production" +
    " Support at (860) 433-LUNG for assistance";

export const SEARCH_ERROR_ALERT_TITLE = "Oops, no matches found!";
export const SEARCH_ERROR_ALERT_MESSAGE = "We couldn't find any records matching your entry. " +
                                          "Please ensure that the information you entered is correct and try again.";


export const NO_PROCEDURES_TITLE = "No Procedures!";
export const NO_PROCEDURES_MESSAGE = "This record type doesn't have Procedures associated with it.";
