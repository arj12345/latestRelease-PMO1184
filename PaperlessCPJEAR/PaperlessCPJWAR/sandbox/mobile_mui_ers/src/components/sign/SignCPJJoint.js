import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { EBDT_BASE } from "../../Constants";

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

const getSignAction = signatureType => {
  // "Sign", "Partial", "Kick"

  if (signatureType === "Sign") {
    return "S";
  } else if (signatureType === "Partial") {
    return "Z";
  } else if (signatureType === "Kick") {
    return "K";
  } else {
    return "?"; //Should never get here, unless signatureTypes are defined incorrectly.
  }
};

const validateConsumableInsert = weldProcedures => {

  console.log("WELD PROCEDURES VALIDATION");
  console.log(weldProcedures);

  if (weldProcedures) {
    console.log(weldProcedures);
    weldProcedures.map(
      (weldProcedure, index) => (
        console.log("Weld Proc Selected " + weldProcedure.wp_selected),
        console.log("Weld Proc  " + weldProcedure.wp_tech_sht),
        console.log("Weld Proc Rev " + weldProcedure.wp_revision)
      )
    );
  }

  //   {weldProcedures.map((weldProcedure, index) => (
  //     <WeldProcedureCard
  //     key={index}
  //     xref={xref}
  //     selected={weldProcedure.wp_selected}
  //     wp_prev_sel={weldProcedure.wp_prev_sel}
  //     techniqueSheet={weldProcedure.wp_tech_sht}
  //     revision={weldProcedure.wp_revision}
  //     electrode={weldProcedure.wp_consum}
  //     procedure={weldProcedure.wp_proc}
  //     position1={weldProcedure.wp_pos1}
  //     position2={weldProcedure.wp_pos2}
  //     position3={weldProcedure.wp_pos3}
  //     position4={weldProcedure.wp_pos4}
  //     position5={weldProcedure.wp_pos5}
  //     position6={weldProcedure.wp_pos6}
  //     sql_org_valu={weldProcedure.sql_org_valu}
  //     setLoadingState={setLoadingState}
  //     activateSelect={activateSelect}
  //     />
  // ))}

  return true;
};

export default class SignCPJJoint {
  constructor(
    xrefId,
    xrefSeq,
    signatureType,
    routingType,
    processType,
    condition,
    hull,
    jointNumber,
    subRoute,
    comment,
    userInfo,
    cpjSignOQEData,
    cpjFillerData,
    allAdminUpdatePendingRecords,
    handleSubmit,
    jointDesign,
    weldProcedures
  ) {
    console.log(cpjSignOQEData);

    // console.log(userInfo);
    this.xrefId = xrefId;
    this.xrefSeq = xrefSeq;
    this.action = getSignAction(signatureType);
    this.routingType = routingType;
    this.processType = processType;
    this.condition = condition;
    this.hull = hull;
    this.jointNumber = jointNumber;
    this.subRoute = subRoute;
    this.comment = comment;
    this.userID = userInfo.userid;
    this.userBadge = userInfo.badge;
    this.cpjSignOQEData = cpjSignOQEData;
    this.cpjFillerData = cpjFillerData;
    this.allAdminUpdatePendingRecords = allAdminUpdatePendingRecords;
    this.handleSubmit = handleSubmit;
    this.jointDesign = jointDesign ? jointDesign : "?";
    this.weldProcedures = weldProcedures;
  }
  executeSign() {
    if (this.jointDesign === "PN-1A") {
      console.log(this.jointDesign);
      //For Consumable Insert Check the Joint needs to be a butt weld or "WB".  For now we need to check on Joint Design equal to PN-1A
      if (validateConsumableInsert(this.weldProcedure)) {
        this.executeSignValidated();
      } else {
        notify("Consumable Insert Weld Procedures Failed!", ERROR);
      }
    } else {
      this.executeSignValidated();
    }
  }

  executeSignValidated() {
    // alert(this.condition)  //Debug to see the condition that is being passed through

    const payload = {
      processType: this.processType,
      action: this.action,
      condition: this.condition,
      jointNumber: this.jointNumber,
      hull: this.hull,
      routingSignatureRecord: {
        xrefId: this.xrefId,
        xrefSeq: this.xrefSeq,
        signType: this.action,
        username: this.userID,
        badge: this.userBadge,
        routingType: this.routingType,
        subRoute: this.subRoute,
        comments: this.comment, //Must not exceed 20 characters.
        dateTime: null,
        id: null
      },
      routingOqeList: this.cpjSignOQEData,
      fillerOqeList: this.cpjFillerData,
      adminUpdatePrevsList: this.allAdminUpdatePendingRecords
    };

    const url = "/PPLSCPJ/rest/executeSign";
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .post(url, JSON.stringify(payload), {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(
        response => {
          // displaySuccessfulResults(response);

          if (response.data.success) {
            this.statusNextJob_DXCS(
              this.xrefId,
              this.xrefSeq,
              response.data.data
            );
            //notify(response.data.message, SUCCESS);
            this.handleSubmit(this.xrefId);
            displaySuccessfulResults(response);
          }
        },
        error => {
          displayErrors(error);
          notify(error.toString(), ERROR);
        }
      );
  }

  statusNextJob_DXCS(xref, sequence, currentRouting) {
    const url = EBDT_BASE + "/rest/cpj/routing";

    //Below credentials are strictly used for testing locally.  This shall be removed prior to TO.
    const user = "EQACPJSign";

    const pwd = "LDAP?test1";

    let cpjStatus = currentRouting;

    if (this.action === "K") {
      cpjStatus = "KICKED";
    }

    if (currentRouting === "COMPLETE") {
      cpjStatus = "SOLD";
    }

    const payload = {
      xref: xref,
      seq: sequence,
      cpj_status: cpjStatus,
      next_job: currentRouting
    };

    return axios
      .post(url, payload, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(res => {
        this.showResults(res);
        notify(res.data.status.description, SUCCESS);
      })
      .catch(e => {
        notify(e.toString(), ERROR);
        console.log(e);
      });
  }

  showResults(response) {
    console.log("Show results from service call");
    console.log(response.data);
  }
}
