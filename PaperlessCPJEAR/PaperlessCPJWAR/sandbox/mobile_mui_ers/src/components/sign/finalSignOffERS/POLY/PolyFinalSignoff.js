import axios from "axios";
import { CREDS_LOCAL, EBDT_BASE, MOBILE_ERS_BASE } from "../../../../Constants";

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

    console.log("***** BEGIN FINAL ERS POLY Signoff *******")

    const cpjSignPayload = {
      signoffOption: this.signType,
      comment: this.comment
    };
    const finalSignoff = await axios.post(`${EBDT_BASE}/rest/shielding/poly/signature/signoff/${this.xref}`, cpjSignPayload)
    console.log("Step 2: ERS DXC Signoff Service to send OQE data")
    console.log(finalSignoff);

    //Have to be careful here since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if FINAL Sign ERS Service really did "Succes" or Failed.
    if (finalSignoff.data.status !== "Success") {
      throw new Error(finalSignoff.data.description);
    }

    return finalSignoff;
  }

}
