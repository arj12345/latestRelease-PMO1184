import { OriginPaletteMode } from "@d604/origin-ui";
import { ReduxCache } from "../index";


export type ErsPreference = {
    xref: string,
    dateCreated: Date
}

export interface Preferences {
    mode?: OriginPaletteMode,
    isStretched?: boolean,
    recentlyViewedErs?: ErsPreference[],
    favoritesErs?: ErsPreference[],
    signRoutingStepDrawerPinned?: boolean,
    editorialDrawerPinned?: boolean,
    reworkDrawerPinned?: boolean,
    cutChitDrawerPinned?: boolean
}

export interface PreferencesStateType extends Omit<ReduxCache, 'data'>{
    data: Preferences | null
}

export interface PreferencesState {
    save: PreferencesStateType,
    prefs: PreferencesStateType
}