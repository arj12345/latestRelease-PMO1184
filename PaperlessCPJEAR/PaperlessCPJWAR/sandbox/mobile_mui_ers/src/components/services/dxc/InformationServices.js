import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE, PMI_BASE, PMI_CONFIG } from "../../../Constants";
import { getDistinctList } from "../../helpers/cpjUtils";
import axios from "axios";

export default class InformationServices {
  constructor(
    xref
  ) {
    this.xref = xref ? xref : "";
  }

  async getAll() {
    const response = await axios.get(`${EBDT_BASE}/rest/ersso/${this.xref}`, CREDS_ERS);
    return await response;
  };

  async getExtraInfo() {
    const response = await axios.get(`${EBDT_BASE}/rest/ersso/info/${this.xref}`, CREDS_ERS);
    return await response;
  };

}
