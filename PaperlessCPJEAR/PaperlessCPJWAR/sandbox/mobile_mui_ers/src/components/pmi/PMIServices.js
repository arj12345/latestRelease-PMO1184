import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE, PMI_BASE, PMI_CONFIG } from "../../Constants";
import axios from "axios";

export default class PMIServices {
  constructor(
    xref
  ) {
    this.xref = xref ? xref : "";
  }

  // Default
  async getDefaultViews() {
    const response = await axios.get(`${PMI_BASE}/searchlight/api/v1/view/xref/${this.xref}/?work-order-specific=true`, PMI_CONFIG);

    return await response.data;
  };

  async getViews(workOrderSpecific) {
    const response = await axios.get(`${PMI_BASE}/searchlight/api/v1/view/xref/${this.xref}/?work-order-specific=${workOrderSpecific}`, PMI_CONFIG);

    return await response.data;
  };
}
