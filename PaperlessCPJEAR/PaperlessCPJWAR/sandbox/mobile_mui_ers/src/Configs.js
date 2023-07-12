
/*
/ These configurable constants were originally stored in Constants.js file.
/ Represents property like config values that can be turned on/off or updated as needed for local testing or specific env testing.
/ Build version const is updated for each CM build and eventual production turnover for tracking deployed versions.
/ Some of the below may eventually be moved to cpj.properties file located on server.  For now they can stay here.
*/


export const BUILD_VERSION = "Q3B3452023v8.4.16";

export const ENABLE_DEBUG_LIVE_MODE = false;  // Should always be false and turned off prior to build for prod.

export const TURN_ON_SIGN_DRAWER_STOPS = true;  // Should always be true and only set to false to help in dev/stage testing

export const TURN_ON_KAFKA_NOTIFY_DETAILS = false;  // Should always be false in PROD to run kafka posts silently in background jobs.

export const DEACTIVATE_ROUTINGS_SUMMARY = false;

export const DEACTIVATE_ROUTINGS_TIMELINE = true;

export const SERVERDOMAIN = window.location.hostname.split('.')[0]

export const getServer = () => {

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

export const getPMIServer = () => {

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


//*************** SHARED STRUCTURAL, CPJ, POLY SECTION *****************************/

export const GDEB_ERROR_MESSAGE = "GDEB Security has prevented this document from opening.  Try Internet Explorer if using Google Chrome."
export const SHIPYARD_SP_22_01_URL = "https://ora.ebnet.gdeb.com/pls/APPL/!display.form/SSP_22.01_RevR.Draft.8_eb_081816.pdf?form_id=10003426885338&access_id=11290426920850&application_id=10101202541506"
export const MOBILE_ERS_TRAINING_GUIDE = "X:\\Eng.604\\Production_Apps\\Electronic_Desktop_Help\\Mobile ERS Web App Training Guide.pdf"


const getMediaQuery = () => {}  //Not currently used

// const isDev = SERVERDOMAIN === 'localhost' || SERVERDOMAIN.indexOf('-dev') == (SERVERDOMAIN.length - 4)
// const isStage = SERVERDOMAIN.indexOf('-stg') == (SERVERDOMAIN.length - 4);

// export const EBDT_BASE = 'https://ebdtw-dev.ebnet.gdeb.com'        //DEV
// export const EBDT_BASE = 'https://ebdtw-stg.ebnet.gdeb.com'        //STAGE
// export const EBDT_BASE = 'https://ebdtw-prd.ebnet.gdeb.com'        //PROD