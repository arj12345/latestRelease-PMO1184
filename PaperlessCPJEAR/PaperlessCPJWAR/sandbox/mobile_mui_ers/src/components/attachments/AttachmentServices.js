import axios from "axios";
import { CREDS_LOCAL, MOBILE_ERS_BASE } from "../../Constants";

export default class AttachmentServices {
  constructor(
    xref
  ) {
    this.xref = xref ? xref : "";
  }

  async getAttachments() {

    //TODO Replace with actual getAttachments Service once ready
    //Use getInfo service for nown and filter on PROD Acronym just to get some sample data for UI testing
    const response = await axios.get(`${MOBILE_ERS_BASE}/getInfo`, CREDS_LOCAL);

    // const onlyPRODFilteredList = response&&response.data&&response.data.data&&response.data.data.filter((d, index) => d.acronym === "PROD");
    const onlyPRODFilteredList = response && response.data && response.data.data && response.data.data.filter((d, index) => index < 7);  //Just get the first 7 records from Usefull info table for testing

    // debugger
    return await onlyPRODFilteredList;;
  };

}
