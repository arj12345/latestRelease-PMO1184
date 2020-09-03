import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";

const displaySuccessfulResults = response => {
  console.log("Code: " + response.status);
  console.log("Status: " + response.statusText);
  console.log(response.data);
};

const displayErrors = error => {
  console.log("Code: " + error.response.status);
  console.log("Status: " + error.response.statusText);
  console.log(error.response.data);
};

const oneAURecord = (record, userID, userBadge, signTypeAU) => {
  console.log(userID + " Badge:"+userBadge)
return         {
  processType:"P2",
  originalSignatureId: record.signatureID,
  condition:"",
  jointNumber:"",
  hull:"",
  routingSignatureRecord: {
      xrefId: record.xrefId,
      xrefSeq: record.xrefSeq,
      signType: signTypeAU,
      // username: userID,
      // badge: userBadge,
      username: "kgagne",
      badge: "065194",
      routingType: record.routingTypeRaw,
      comments: "Test Comment",
      dateTime: null,
      id: null
  },
  routingOqeList:[
      {
          id:{
              name: "WELDER_COUNT",
              signatureId: 0
          },
          counter: 0,
          value: "1",
      },
      {
          id:{
              name: "WELD_LAYER",
              signatureId: 0
          },
          counter:1,
          value: "1",
      },
  ],
  fillerOqeList:[
    
]
}
}

const initPrevAndKickRecordsPayload = (kickedRecords, prevRecords, userID, userBadge) =>{

  const allRecords = [];

    kickedRecords.map((kickRecord, index) => {
      // console.log(
      //   ` ${kickRecord.signatureID} , ${kickRecord.xrefId} , ${kickRecord.xrefSeq}, ${kickRecord.routinTypeRaw}, ${kickRecord.dateTime} ${kickRecord.oqes}`
      // );
      allRecords.push(oneAURecord(kickRecord, userID, userBadge, "AUEK"))
    })

  //Show Prev Records
    prevRecords.map((prevRecord, index) => {
      // console.log(
      //   ` ${prevRecord.signatureID} , ${prevRecord.xrefId} ,  ${prevRecord.xrefSeq},  ${prevRecord.routingType}, ${prevRecord.dateTime} ${prevRecord.oqes}`
      // );
      allRecords.push(oneAURecord(prevRecord, userID, userBadge, "AUEP"))

    })

  return {signaturesWithOqesAndFillers : allRecords}

}

// userInfo,
// kickedRecords,
// prevRecords, 
// handleClose,
// handleSubmit


export default class AdminUpdateSignAllJoints {
  constructor(
    xref,
    userInfo,
    kickedRecords,
    prevRecords, 
    handleClose,
    handleSubmit,
    setLoadingAction
  ) {
    this.xref = xref;
    this.kickedRecords = kickedRecords;
    this.prevRecords = prevRecords;
    this.userInfo = userInfo;
    this.userID = userInfo.userid;
    this.userBadge = userInfo.badge;
    this.handleClose = handleClose;
    this.handleSubmit = handleSubmit
    this.setLoadingAction = setLoadingAction
  }
  executeSign() {

    // this.userID = userInfo.userid;
    // this.userBadge = userInfo.badge;
    // console.log(userInfo.givenname + " badgeee:" +userInfo.badge + " id:"+userInfo.userid)


    const payload = initPrevAndKickRecordsPayload(this.kickedRecords, this.prevRecords, this.userID, this.userBadge);

    const url = "PPLSCPJ/rest/adminUpdateEditorial";
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .post(url, payload, {
      // .post(url, JSON.stringify(payload), {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(
        response => {
          // displaySuccessfulResults(response);

          if (response.data.success) {
            notify(response.data.message, SUCCESS);

            this.handleClose();
            this.handleSubmit(this.xref);
            displaySuccessfulResults(response);
            this.setLoadingAction(false);
          }
        },
        error => {
          displayErrors(error);
          notify(error.toString(), ERROR);
          this.handleClose();
          this.handleSubmit(this.xref);
          this.setLoadingAction(false);
        }
      );
  }
}
