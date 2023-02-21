import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE, PMI_BASE, PMI_CONFIG } from "../../../Constants";
import { getDistinctList } from "../../helpers/cpjUtils";
import axios from "axios";

export default class AssignmentsServices {
  constructor(
    xref,
    sequence
  ) {
    this.xref = xref ? xref : "";
    this.sequence = sequence ? sequence : "";
  }

  async getAssignments() {

    // const response = await axios.get(`${EBDT_BASE}/rest/cpj/assignments/?xref=${this.xref}`, CREDS_ERS);

    const response = await axios.get(`${EBDT_BASE}/rest/cpj/assignments/?xref=YM3LG`, CREDS_ERS);

    return await response.data;
  };

  async getDistinctHeatNumbers() {

    let heatNumbers = [];

    //TODO CGOLDM-1998
    // https://ebdt-dev.ebnet.gdeb.com/rest/cpj/assignments/?xref=YHHQL
    // Dev examples YHHQL  = has assignment data with heatNumbers 1 - 4
    // Dev examples YM3LG  = has assignment data but no heatNumbers
    // Dev examples 89sXK  = has assignment data with only heatNumber1


    const response = await axios.get(`${EBDT_BASE}/rest/cpj/assignments/?xref=${this.xref}`, CREDS_ERS);  //TODO Keep this when good test data is available

    // const response = await axios.get(`${EBDT_BASE}/rest/cpj/assignments/?xref=YHHQL`, CREDS_ERS);  //TODO TEST ONLY CODE
    // const response = await axios.get(`${EBDT_BASE}/rest/cpj/assignments/?xref=YM3LG`, CREDS_ERS);  //TODO TEST ONLY CODE
    // const response = await axios.get(`${EBDT_BASE}/rest/cpj/assignments/?xref=89SXK`, CREDS_ERS);  //TODO TEST ONLY CODE

    const rd = await response.data;

    const assignments = rd && rd.assignments;

    //go through all assignment records and create entire heatNumber 1 - 4 list for every assignment record
    assignments && assignments.map(ass => {
      // console.log(ass)

      // if (ass.xrefSeq === this.sequence) {  //Only record assignment records with matching xref seq
      const badge = ass.person && ass.person.trim();
      const xrefSeq = ass.xrefSeq && ass.xrefSeq.trim();

      const heatN1 = ass.heatNumber1 && ass.heatNumber1.trim();
      const heatN2 = ass.heatNumber2 && ass.heatNumber2.trim();
      const heatN3 = ass.heatNumber3 && ass.heatNumber3.trim();
      const heatN4 = ass.heatNumber4 && ass.heatNumber4.trim();

      const specialDisplay1 = heatN1 + " Badge " + badge + " Seq " + xrefSeq;
      const specialDisplay2 = heatN2 + " Badge " + badge + " Seq " + xrefSeq;
      const specialDisplay3 = heatN3 + " Badge " + badge + " Seq " + xrefSeq;
      const specialDisplay4 = heatN4 + " Badge " + badge + " Seq " + xrefSeq;

      //Since the AWPPS.ASSIGNMENT table can store heat numbers as both null or empty string we need to check on these conditions before pushing as valid records
      heatN1 && heatNumbers.push(specialDisplay1);
      heatN2 && heatNumbers.push(specialDisplay2);
      heatN3 && heatNumbers.push(specialDisplay3);
      heatN4 && heatNumbers.push(specialDisplay4);
      // }
    })

    //Clean up list and only return the unique set of heatNumbers
    heatNumbers = getDistinctList(heatNumbers);

    console.log(`Heat Numbers Found: ${heatNumbers}`)

    return heatNumbers;
  };

}
