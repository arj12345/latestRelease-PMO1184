import { LEAD, LEADC4, LEADF1, LEADF4, LEADL3, LEADL6, LEADP1, MECHANICAL, NAVS, P1, P2, P3, POLY, LEADB4 } from "../../Constants";


//Checks on any process types that are run through paperless/mobile and returns true if so. Currently CPJs, Shielding POLY and LEADs.  
export const paperlessProcessType = (processType) => {

  let correctProcess = false;  //default unless one of below conditions is true

  switch (processType) {
    case P1:
      correctProcess = true;
      break;
    case P2:
      correctProcess = true;
      break;
    case P3:
      correctProcess = true;
      break;
    case MECHANICAL:
      correctProcess = true;
      break;
    case NAVS:
      correctProcess = true;
      break;
    case POLY:
      correctProcess = true;
      break;
    case LEAD:
      correctProcess = true;
      break;
    case LEADF1:
      correctProcess = true;
      break;
    case LEADP1:
      correctProcess = true;
      break;
    case LEADL3:
      correctProcess = true;
      break;
    case LEADC4:
      correctProcess = true;
      break;
    case LEADF4:
      correctProcess = true;
      break;
    case LEADB4:
      correctProcess = true
      break
    case LEADL6:
      correctProcess = true;
      break;

    default:
      break;
  }

  return correctProcess;
}

export const allCPJ = (processType) => {

  let correctProcess = false;  //default unless one of below conditions is true

  switch (processType) {
    case P1:
      correctProcess = true;
      break;
    case P2:
      correctProcess = true;
      break;
    case P3:
      correctProcess = true;
      break;
    case MECHANICAL:
      correctProcess = true;
      break;
    case NAVS:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

export const polyOrLead = (processType) => {

  let correctProcess = false;  //default unless one of below conditions is true

  switch (processType) {
    case POLY:
      correctProcess = true;
      break;
    case LEAD:
      correctProcess = true;
      break;
    case LEADF1:
      correctProcess = true;
      break;
    case LEADP1:
      correctProcess = true;
      break;
    case LEADL3:
      correctProcess = true;
      break;
    case LEADC4:
      correctProcess = true;
      break;
    case LEADF4:
      correctProcess = true;
      break;
    case LEADB4:
      correctProcess = true
      break
    case LEADL6:
      correctProcess = true;
      break;

    default:
      break;
  }

  return correctProcess;
}

export const cpjP1NN = (processType) => {

  let correctProcess = false;

  switch (processType) {
    case P1:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

export const cpjP2 = (processType) => {

  let correctProcess = false;

  switch (processType) {
    case P2:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

export const poly = (processType) => {

  let correctProcess = false;

  switch (processType) {
    case POLY:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

export const allLEADTypes = (processType) => {

  let correctProcess = false;

  switch (processType) {
    case LEAD:
      correctProcess = true;
      break;
    case LEADF1:
      correctProcess = true;
      break;
    case LEADP1:
      correctProcess = true;
      break;
    case LEADL3:
      correctProcess = true;
      break;
    case LEADC4:
      correctProcess = true;
      break;
    case LEADF4:
      correctProcess = true;
      break;
    case LEADB4:
      correctProcess = true
      break
    case LEADL6:
      correctProcess = true;
      break;
    default:
      break;
  }

  return correctProcess;
}

