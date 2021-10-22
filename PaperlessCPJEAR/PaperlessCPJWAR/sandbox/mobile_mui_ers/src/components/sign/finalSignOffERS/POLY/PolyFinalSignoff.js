import axios from "axios";
import { EBDT_BASE, MOBILE_ERS_BASE, JFP2, INITIAL_CPJ_ROUTING, P2_FINAL_NDT, CREDS_LOCAL } from "../../../../Constants";
import getURLAndPayload from "../../../helpers/GetURLAndPayload"

export default class PolyFinalSignoff {
  constructor(
    xref,
    sequence,
    signType,
    comment,
    isJointButtWeld,
    currentRouting, //Used along with Partial Cut Chit to determine if NDT Disposition oqe should be "R" or blank. On P2 Final Sign it should be COMPLETE and oqe will be set to "A"
    processType
    ) {
    this.xref = xref;
    this.sequence = sequence;
    this.signType = signType;
    this.comment = comment;
    this.isJointButtWeld = isJointButtWeld;
    this.currentRouting = currentRouting;
    this.processType = processType
  }

  getSignatures = () => {
    const url = `${MOBILE_ERS_BASE}/getSignatures/${this.xref}/${this.sequence}`;

    axios
      .get(url, CREDS_LOCAL)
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

    // const allCPJSignsResponse = await axios
    //   .get(`${MOBILE_ERS_BASE}/getSignatures/${this.xref}/${this.sequence}`, CREDS_LOCAL)

    // console.log("Step 1: get CPJ Signatures Response")
    // console.log(allCPJSignsResponse);

    // const allCPJSignatures = await allCPJSignsResponse.data.data;

    // const finalP2Package = new FinalP2ERSPackage(allCPJSignatures, this.isJointButtWeld, this.signType);

    // console.log("All Signatures: " + finalP2Package.getAllSignatures());
    // console.log("MotherHoodRev: " + finalP2Package.getMotherHoodRev());
// •	Poly signing service is available  - POST to …/rest/shielding/poly/signature/signoff/{xref}. Input is the same as our other signing service
const cpjSignPayload = {
  signoffOption: this.signType,
  comment: this.comment
    };
    const ersFinalSignoff = await axios.post(`${EBDT_BASE}/rest/shielding/poly/signature/signoff/${this.xref}`, cpjSignPayload)
    console.log("Step 2: ERS DXC Signoff Service to send OQE data")
    console.log(ersFinalSignoff);

    //Have to be careful here since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if FINAL Sign ERS Service really did "Succes" or Failed.
    if (ersFinalSignoff.data.status !== "Success") {
      throw new Error(ersFinalSignoff.data.description);
    }

    //Only execute step 3 of setting nextJob to COMPLM if this is a sign on FINAL NDT routing.  
    // Partial signs being called from Cut Chit will not require this step to be executed.
    if (this.signType === "Sign") {

      const urlAndPayload = getURLAndPayload(this.processType, this.xref,this.sequence,"SOLD", "COMPLM")
      const url = urlAndPayload.url
      const finalNextJobPayload = urlAndPayload.payload

      const ersSetNextJobOnFinalSign = await axios.post(url, finalNextJobPayload)
      console.log("Step 3: Set CPJ Status to SOLD and NextJob to COMPLM")
      console.log(ersSetNextJobOnFinalSign);
    }

    return ersFinalSignoff;
  }

}
