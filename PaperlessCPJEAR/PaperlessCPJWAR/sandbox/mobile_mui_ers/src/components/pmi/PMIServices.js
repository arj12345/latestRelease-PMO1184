import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE, PMI_BASE, PMI_CONFIG } from "../../Constants";
import axios from "axios";

export default class PMIServices {
  constructor(
    xref
  ) {
    this.xref = xref ? xref : "";
  }

  async getViews() {

    return [];
  };

  //TODO Currently being updated by PMI team and broken.  Needs to be updated eventually.
  // async getViews() {

  //   const response = await axios.get(`${PMI_BASE}/searchlight/api/v1/view/joint?xref=${this.xref}`, PMI_CONFIG);

  //   return await response.data;;
  // };

}
