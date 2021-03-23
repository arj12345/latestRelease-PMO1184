import axios from "axios";
import { EBDT_BASE, MOBILE_ERS_BASE, JFP2, INITIAL_CPJ_ROUTING } from "../../Constants";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import FinalP2ERSPackage from "./FinalP2ERSPackage";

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

const localServerUser = "weblogic";
const localServerPass = "welcome1";

const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

const singleOQEPayload = (
  labelName,
  legacyName,
  required,
  value,
  length,
  sequence
) => {
  const payload = {
    labelName: "Rev Used",
    legacyName: "Rev Used",
    required: "F",
    value: "1",
    length: "3",
    sequence: "1"
  };

  return payload;
};

const oqeListPayload = oqeList => {
  const payload = {
    oqeField: singleOQEPayload
  };

  return payload;
};

const signoffPayLoad = (signoffOption, comment) => {
  const payload = {
    signoffOption: signoffOption,
    comment: comment,
    oqeFieldList: oqeListPayload
  };

  return payload;
};

export default class CPJFinalSignoff {
  constructor(
    xref,
    sequence,
    signType,
    comment
  ) {
    this.xref = xref;
    this.sequence = sequence;
    this.signType = signType;
    this.comment = comment;
  }

  getSignatures = () => {
    const url = `${MOBILE_ERS_BASE}/getSignatures/${this.xref}/${this.sequence}`;

    //Below credentials are strictly used for testing local DBs.  This shall be removed prior to TO.
    const user = "weblogic";
    const pwd = "welcome1";

    // console.log("Get Signatures CPJ Service: " + url)

    axios
      .get(url, {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(response => {
        const res = response.data.data;
        this.setState({ cpjSignatures: res });
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  async initialize() {

    console.log("***** BEGIN FINAL ERS Signoff *******")

    const response1 = await axios
      .get(`${MOBILE_ERS_BASE}/getSignatures/${this.xref}/${this.sequence}`, {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })

    console.log("Step 1: get CPJ Signatures Response")
    console.log(response1);

    const allCPJSignatures = await response1.data.data;

    const finalP2Package = new FinalP2ERSPackage(allCPJSignatures);

    // finalPackage.getAllSignatures();
    console.log("Drawing Rev: " + finalP2Package.getRevUsed())
    console.log("MotherHoodRev: " + finalP2Package.getMotherHoodRev());
    console.log("Fitter Badge: " + finalP2Package.getFitterBadge());
    console.log("Final Inspection Badge: " + finalP2Package.getFinalInspectionBadge());
    console.log("Completion location Code: " + finalP2Package.getCompletionLocation())
    console.log("Root NDT: " + finalP2Package.getRootNDT());
    console.log("Final NDT: " + finalP2Package.getFinalNDT());


    const cpjSignPayload = {
      signoffOption: this.signType,
      comment: this.comment,
      oqeFieldList: {
        oqeField: [
          { labelName: "Rev Used", legacyName: "Rev Used", required: " ", value: finalP2Package.getRevUsed(), length: "3", sequence: "1" },
          { labelName: "Weld Proc Rev", legacyName: "Weld Proc Rev", required: " ", value: finalP2Package.getMotherHoodRev(), length: "2", sequence: "2" },
          { labelName: "Fitter Badge", legacyName: "Fitter Badge", required: " ", value: finalP2Package.getFitterBadge(), length: "9", sequence: "3" },
          { labelName: "Final Insp Badge", legacyName: "Final Insp Badge", required: " ", value: "123456", length: "9", sequence: "4" },
          { labelName: "Root NDT", legacyName: "Root NDT", required: " ", value: finalP2Package.getRootNDT(), length: "2", sequence: "5" },
          { labelName: "Final NDT", legacyName: "Final NDT", required: " ", value: finalP2Package.getFinalNDT(), length: "2", sequence: "6" },
          { labelName: "NDT Disp Date", legacyName: "NDT Disp Date", required: " ", value: "03/18/2021", length: "10", sequence: "7" },
          { labelName: "Sold Date", legacyName: "Sold Date", required: " ", value: " ", length: "10", sequence: "8" },
          { labelName: "Compl Loc", legacyName: "Compl Loc", required: " ", value: finalP2Package.getCompletionLocation(), length: "1", sequence: "9" },
        ]
      }

    };
    debugger
    const ersFinalSignoff = await axios.post(`${EBDT_BASE}/rest/cpj/signature/signoff/${this.xref}`, cpjSignPayload, {
      auth: {
        username: SingleSignOnUser,
        password: SingleSignOnPWD
      }
    })
    console.log("Step 2: FINAL Sign ERS DXC Service Completed")
    console.log(ersFinalSignoff);


  }
 
}
