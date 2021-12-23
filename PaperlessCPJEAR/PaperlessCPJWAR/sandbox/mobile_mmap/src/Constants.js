

//*************** SERVER AND CM BUSECTION *****************************/

export const BUILD_VERSION = "Build (Q12022.03)";

export const CREDS_LOCAL = null;
export const CREDS_ERS = null;

export const MOBILE_MMAP_BASE = "/rest";

export const SERVERDOMAIN = window.location.hostname.split('.')[0]
// const isDev = SERVERDOMAIN === 'localhost' || SERVERDOMAIN.indexOf('-dev') == (SERVERDOMAIN.length - 4)
// const isStage = SERVERDOMAIN.indexOf('-stg') == (SERVERDOMAIN.length - 4);

// urlString = "https://ipde-mmap.ipde.gdeb.com:7082/MMAP";
// urlString = "https://ipde-mmap-stg.ipde.gdeb.com:7082/MMAP";	
// urlString = "https://ipde-mmap-dev.ipde.gdeb.com:7082/rest";

const getServer = () => {

  let serverURL = '';  //LOCAL Testing

  if (SERVERDOMAIN.includes("-prd")) {  //PROD
    serverURL = 'https://ipde-mmap.ipde.gdeb.com:7082';
  }
  else if (SERVERDOMAIN.includes("-stg")) {   //STAGE
    serverURL = 'https://ipde-mmap-stg.ipde.gdeb.com:7082'
  }
  else if (SERVERDOMAIN.includes("-dev")) {  //DEV
    serverURL = 'https://ipde-mmap-dev.ipde.gdeb.com:7082'
  }

  return serverURL;
}

export const EBDT_BASE = getServer();





export const GDEB_ERROR_MESSAGE =
  "GDEB Security has prevented this document from opening.  Try Internet Explorer if using Google Chrome."

export const SHIPYARD_SP_22_01_URL = 
"https://ora.ebnet.gdeb.com/pls/APPL/!display.form/SSP_22.01_RevR.Draft.8_eb_081816.pdf?form_id=10003426885338&access_id=11290426920850&application_id=10101202541506"

export const MOBILE_ERS_TRAINING_GUIDE = "X:\\Eng.604\\Production_Apps\\Electronic_Desktop_Help\\Mobile ERS Web App Training Guide.pdf"

//Used to link to handleSubmit call on XREF search for Search ICON mouse click
export const HOMEPAGE_XREF_SEARCH_ID = "HomeXREFSearchIconID"  

// export const EBDT_BASE = ''                                       //Local Testing
// export const EBDT_BASE = 'https://ebdtw-dev.ebnet.gdeb.com'        //DEV
// const EBDT_BASE = 'https://ebdtw-stg.ebnet.gdeb.com'               //STAGE
// const EBDT_BASE = 'https://ebdtw-prd.ebnet.gdeb.com'               //PROD
