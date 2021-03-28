import axios from "axios";
import { EBDT_BASE, MOBILE_ERS_BASE, JFP2, INITIAL_CPJ_ROUTING } from "../../../../Constants";
import FinalP2ERSPackage from "./FinalP2ERSPackage";

const localServerUser = "weblogic";
const localServerPass = "welcome1";

const SingleSignOnUser = "EQACPJSign";
const SingleSignOnPWD = "LDAP?test1";

export default class CPJFinalSignoff {
  constructor(
    xref,
    sequence,
    signType,
    comment,
    isJointButtWeld,
  ) {
    this.xref = xref;
    this.sequence = sequence;
    this.signType = signType;
    this.comment = comment;
    this.isJointButtWeld = isJointButtWeld;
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

  async sign() {

    console.log("***** BEGIN FINAL ERS Signoff *******")

    const allCPJSignsResponse = await axios
      .get(`${MOBILE_ERS_BASE}/getSignatures/${this.xref}/${this.sequence}`, {
        auth: {
          username: localServerUser,
          password: localServerPass
        }
      })

    console.log("Step 1: get CPJ Signatures Response")
    console.log(allCPJSignsResponse);

    const allCPJSignatures = await allCPJSignsResponse.data.data;

    const finalP2Package = new FinalP2ERSPackage(allCPJSignatures, this.isJointButtWeld);

    // console.log("All Signatures: " + finalP2Package.getAllSignatures());
    // console.log("Drawing Rev: " + finalP2Package.getRevUsed())
    // console.log("MotherHoodRev: " + finalP2Package.getMotherHoodRev());
    // console.log("Fitter Badge: " + finalP2Package.getFitterBadge());
    // console.log("Final Inspection Badge: " + finalP2Package.getFinalInspectionBadge());
    // console.log("Completion location Code: " + finalP2Package.getCompletionLocation())
    // console.log("Root NDT: " + finalP2Package.getRootNDT());
    // console.log("Final NDT: " + finalP2Package.getFinalNDT());
    //  console.log("Filler Material 1" + finalP2Package.getFillerMaterial1());
    //  console.log("Welder 1 Badge=" + finalP2Package.getWelderBadge1());
    //  console.log("Welder 6 Badge=" + finalP2Package.getWelderBadge6());
    //  console.log("Greater than Six=" + finalP2Package.getGreaterThanSixWelders());


    const cpjSignPayload = {
      signoffOption: this.signType,
      comment: this.comment,
      oqeFieldList: {
        oqeField: [
          { labelName: "Rev Used", legacyName: "Rev Used", required: "T", value: finalP2Package.getRevUsed(), length: "3", sequence: "1" },
          { labelName: "Weld Proc Rev", legacyName: "Weld Proc Rev", required: "T", value: finalP2Package.getMotherHoodRev(), length: "2", sequence: "2" },
          { labelName: "MQS ID 1", legacyName: "MQS ID 1", required: "T", value: "", length: "22", sequence: "3" },
          { labelName: "MQS ID 2", legacyName: "MQS ID 2", required: "T", value: "", length: "22", sequence: "4" },
          { labelName: "Fitter Badge", legacyName: "Fitter Badge", required: "T", value: finalP2Package.getFitterBadge(), length: "9", sequence: "5" },
          { labelName: "MV Badge", legacyName: "MV Badge", required: "T", value: "", length: "9", sequence: "6" },
          { labelName: "PT RPR", legacyName: "PT RPR", required: "T", value: "", length: "1", sequence: "7" },
          { labelName: "Compl Loc", legacyName: "Compl Loc", required: "T", value: finalP2Package.getCompletionLocation(), length: "1", sequence: "8" },
          { labelName: "Filler Material 1", legacyName: "Filler Material 1", required: " ", value: finalP2Package.getFillerMaterial1(), length: "22", sequence: "9" },
          { labelName: "Welder 1", legacyName: "Welder 1", required: "T", value: finalP2Package.getWelderBadge1(), length: "9", sequence: "10" },
          { labelName: "Welder 2", legacyName: "Welder 2", required: "T", value: finalP2Package.getWelderBadge2(), length: "9", sequence: "11" },
          { labelName: "Welder 3", legacyName: "Welder 3", required: "T", value: finalP2Package.getWelderBadge3(), length: "9", sequence: "12" },
          { labelName: "Welder 4", legacyName: "Welder 4", required: "T", value: finalP2Package.getWelderBadge4(), length: "9", sequence: "13" },
          { labelName: "Welder 5", legacyName: "Welder 5", required: "T", value: finalP2Package.getWelderBadge5(), length: "9", sequence: "14" },
          { labelName: "Welder 6", legacyName: "Welder 6", required: "T", value: finalP2Package.getWelderBadge6(), length: "9", sequence: "15" },
          { labelName: "GT 6", legacyName: "GT 6", required: "T", value: finalP2Package.getGreaterThanSixWelders(), length: "1", sequence: "16" },
          { labelName: "Root NDT", legacyName: "Root NDT", required: "T", value: finalP2Package.getRootNDT(), length: "2", sequence: "17" },
          { labelName: "Final NDT", legacyName: "Final NDT", required: "T", value: finalP2Package.getFinalNDT(), length: "2", sequence: "18" },
          { labelName: "Final VT NDT", legacyName: "Final VT NDT", required: "T", value: finalP2Package.getFinalVTNDT(), length: "2", sequence: "19" },
          { labelName: "Final Insp Badge", legacyName: "Final Insp Badge", required: "T", value: finalP2Package.getFinalInspectionBadge(), length: "9", sequence: "20" },
          { labelName: "NDT Disp", legacyName: "NDT Disp", required: "T", value: finalP2Package.getNDTDisp(), length: "1", sequence: "21" },
          { labelName: "ID OK", legacyName: "ID OK", required: "T", value: finalP2Package.getFinalIdOk(), length: "1", sequence: "22" },
          { labelName: "GTA", legacyName: "GTA", required: "T", value: "", length: "1", sequence: "23" },
          { labelName: "NDT Disp Date", legacyName: "NDT Disp Date", required: "T", value: finalP2Package.getFinalNDTDispositionDate(), length: "10", sequence: "24" },
          { labelName: "RT Deg Act", legacyName: "RT Deg Act", required: "T", value: "", length: "3", sequence: "25" },
          { labelName: "Sold Date", legacyName: "Sold Date", required: "T", value: finalP2Package.getSoldDate(), length: "10", sequence: "26" },
        ]
      }

    };

    const ersFinalSignoff = await axios.post(`${EBDT_BASE}/rest/cpj/signature/signoff/${this.xref}`, cpjSignPayload)
    console.log("Step 2: ERS DXC Signoff Service to send OQE data")
    console.log(ersFinalSignoff);

    // const signoffResponseData = await ersFinalSignoff.data.status;
    // debugger
    
    // if(signoffResponseData === "Success"){
      const finalNextJobPayload = {
        xref: this.xref,
        seq: this.sequence,
        cpj_status: "SOLD",
        next_job: "COMPLM"
      };
      
      debugger
      const ersSetNextJobOnFinalSign = await axios.post(`${EBDT_BASE}/rest/cpj/routing`, finalNextJobPayload,  {
        auth: {
          username: SingleSignOnUser,
          password: SingleSignOnPWD
        }
      })
      debugger
      console.log("Step 3: Set CPJ Status to SOLD and NextJob to COMPLM")
      console.log(ersSetNextJobOnFinalSign);
    // }
  }

  async setERSSoldNextJob() {

    const finalNextJobPayload = {
      xref: this.xref,
      seq: this.sequence,
      cpj_status: "SOLD",
      next_job: "COMPLM"
    };

    const ersSetNextJobOnFinalSign = await axios.post(`${EBDT_BASE}/rest/cpj/routing`, finalNextJobPayload
    , {
      auth: {
        username: SingleSignOnUser,
        password: SingleSignOnPWD
      }
    }
    )
    console.log("Step 3: Set CPJ Status to SOLD and NextJob to COMPLM")
    console.log(ersSetNextJobOnFinalSign);
  }
}
