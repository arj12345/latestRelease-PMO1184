import { Preferences } from '../model';
import { PROCESS_TYPES } from './Strings';

export const DEFAULT_PREFERENCES: Preferences = {
  mode: 'system',
  isStretched: false,
  recentlyViewedErs: [],
  favoritesErs: [],
  signRoutingStepDrawerPinned: false,
  editorialDrawerPinned: false,
  reworkDrawerPinned: false,
  cutChitDrawerPinned: false
};

export const FIT_POPULATED_FILLERS_COLLECTION_STATE = (processType: string, fillerMic: string, fillerMatType: string, fillerMatSize: string, counter:number = 1) => {
  if (processType === PROCESS_TYPES.P1) {
    return { FillerMic: fillerMic, FillerMatType: fillerMatType, FillerMatSize: fillerMatSize, FillerRmrNum: '', FillerNotRecordedMQS: 'NO', Counter: counter};
  }
  return {
    FillerMic: fillerMic,
    FillerMatType: fillerMatType,
    FillerMatSize: fillerMatSize,
    Counter: counter,
  };
};

export const DEFAULT_FILLERS_COLLECTION_STATE = (processType: string, counter:number = 1) => {
  if (processType === PROCESS_TYPES.P1) {
    return { FillerMic: '', FillerMatType: '', FillerMatSize: '', FillerRmrNum: '', FillerNotRecordedMQS: 'NO', Counter: counter};
  }
  return {
    FillerMic: '',
    FillerMatType: '',
    FillerMatSize: '',
    Counter: counter,
  };
};

export const DEFAULT_FILLERS_COLLECTION_LABELS = {
  FillerMic: 'Filler MIC',
  FillerMatType: 'Filler Material Type',
  FillerMatSize: 'Filler Material Size',
  FillerRmrNum: 'RMR Number',
  FillerNotRecordedMQS: 'Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?',
};
