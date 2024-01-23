import { Preferences } from "../model";

export enum StorageKeys {
    ORIGIN_UI_STRETCH = "origin-ui-stretch",
    NAVIGATION_DRAWER_PINNED = 'navigation-drawer-pinned',
    DETAILS_DRAWER_PINNED = 'details-drawer-pinned',
    HOME_ERS_RECORD_ALERT = 'home-ers-record-alert'
}

export const Labels = {
    HOME_TITLE: "Home",
    MANAGE_OVERRIDES_TITLE: "Manage Overrides",
    MY_RECORDS_TITLE: "My Records",
    SEARCH_RESULTS_TITLE: "Search Results",
    VIEW_ERS_RECORD_TITLE: 'View ERS Record'
}

export const DEFAULT_PREFERENCES : Preferences = {
    mode:"system",
    isStretched: false,
    recentlyViewedErs:[],
    favoritesErs:[]
  };