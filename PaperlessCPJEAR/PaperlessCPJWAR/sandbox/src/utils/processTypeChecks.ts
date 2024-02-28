import { PROCESS_TYPES } from "../constants/Strings";



//Checks on any process types that are run through paperless/mobile and returns true if so. Currently CPJs, Shielding POLY and LEADs.  
export const paperlessProcessType = (processType : string) => {

  let correctProcess = false;  //default unless one of below conditions is true

  switch (processType) {
    case PROCESS_TYPES.P1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.P2:
      correctProcess = true;
      break;
    case PROCESS_TYPES.P3:
      correctProcess = true;
      break;
    case PROCESS_TYPES.MECHANICAL:
      correctProcess = true;
      break;
    case PROCESS_TYPES.NAVS:
      correctProcess = true;
      break;
    case PROCESS_TYPES.POLY:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEAD:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADF1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADP1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADL3:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADC4:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADF4:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADB4:
      correctProcess = true
      break
    case PROCESS_TYPES.LEADL6:
      correctProcess = true;
      break;

    default:
      break;
  }

  return correctProcess;
}

export const allCPJ = (processType : string) => {

  let correctProcess = false;  //default unless one of below conditions is true

  switch (processType) {
    case PROCESS_TYPES.P1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.P2:
      correctProcess = true;
      break;
    case PROCESS_TYPES.P3:
      correctProcess = true;
      break;
    case PROCESS_TYPES.MECHANICAL:
      correctProcess = true;
      break;
    case PROCESS_TYPES.NAVS:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

export const polyOrLead = (processType : string) => {

  let correctProcess = false;  //default unless one of below conditions is true

  switch (processType) {
    case PROCESS_TYPES.POLY:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEAD:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADF1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADP1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADL3:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADC4:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADF4:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADB4:
      correctProcess = true
      break
    case PROCESS_TYPES.LEADL6:
      correctProcess = true;
      break;

    default:
      break;
  }

  return correctProcess;
}

export const cpjP1NN = (processType : string) => {

  let correctProcess = false;

  switch (processType) {
    case PROCESS_TYPES.P1:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

export const cpjP2 = (processType : string) => {

  let correctProcess = false;

  switch (processType) {
    case PROCESS_TYPES.P2:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

export const poly = (processType : string) => {

  let correctProcess = false;

  switch (processType) {
    case PROCESS_TYPES.POLY:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

export const allLEADTypes = (processType : string) => {

  let correctProcess = false;

  switch (processType) {
    case PROCESS_TYPES.LEAD:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADF1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADP1:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADL3:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADC4:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADF4:
      correctProcess = true;
      break;
    case PROCESS_TYPES.LEADB4:
      correctProcess = true
      break
    case PROCESS_TYPES.LEADL6:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

