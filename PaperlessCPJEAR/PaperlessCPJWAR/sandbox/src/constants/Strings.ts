import { Preferences } from "../model";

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
    MY_RECORDS_TITLE: "My Records",
    SEARCH_RESULTS_TITLE: "Search Results",
    VIEW_ERS_RECORD_TITLE: 'View ERS Record',
    VIEW_ERS_RECORD_ROUTINGS: 'Routings',
    VIEW_ERS_RECORD_INFORMATION: 'Information',
    VIEW_ERS_RECORD_PROCEDURES: 'Procedures',
    VIEW_ERS_RECORD_ATTACHMENTS: 'Attachments'
};

export const DEFAULT_PREFERENCES : Preferences = {
    mode:"system",
    isStretched: false,
    recentlyViewedErs:[],
    favoritesErs:[]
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

export const SEARCH_ERROR_ALERT_TITLE = "Oops, no matches found!";
export const SEARCH_ERROR_ALERT_MESSAGE = "We couldn't find any records matching your entry. " +
                                          "Please ensure that the information you entered is correct and try again.";
