import axios from "axios";
import { CREDS_LOCAL, MOBILE_ERS_BASE } from "../../Constants";

export default class AttachmentServices {
  constructor(
    xref,
    sequence,
    processType,
    routingType,
    userInfo
  ) {
    this.xref = xref ? xref : "";
    this.sequence = sequence ? sequence : "";
    this.processType = processType ? processType : "";
    this.routingType = routingType ? routingType : "";
    this.userInfo = userInfo ? userInfo : "";
  }

  // async getAttachments() {

  //   //TODO Replace with actual getAttachments Service once ready
  //   //Use getInfo service for nown and filter on PROD Acronym just to get some sample data for UI testing
  //   const response = await axios.get(`${MOBILE_ERS_BASE}/getInfo`, CREDS_LOCAL);

  //   // const onlyPRODFilteredList = response&&response.data&&response.data.data&&response.data.data.filter((d, index) => d.acronym === "PROD");
  //   const onlyPRODFilteredList = response && response.data && response.data.data && response.data.data.filter((d, index) => index < 7);  //Just get the first 7 records from Usefull info table for testing

  //   return await onlyPRODFilteredList;
  // };

  async getAttachments()  {
    
    //const url = "/Mobile_ERS/rest/getAttachments/" + this.xref + "/" + this.sequence + "/" + this.processType;

    const url = `${MOBILE_ERS_BASE}/getAttachments/${this.xref}/${this.processType}`;

    const response = await axios.get(url, CREDS_LOCAL) 

    console.log(response.data);
    // console.log(response.data.data[0])
    // console.log(response.data.data[0].attachment)

    return await response.data.data
    }

    async insertAttachment (attachmentToInsert, attachmentTitle, attachmentComment, attachmentFilename, attachmentFileType) {
  
        const btoaString = btoa(attachmentToInsert)
    
        console.log("BTOA")
        console.log(btoaString)

        const routingType = this.routingType ? this.routingType : null
    
        const payloadAttachment = {
        id: {
            xrefId: this.xref,
            attachmentId: 0
        },
        xrefSeq: this.sequence,
        routingType: routingType,
        processType: this.processType,
        attachmentTitle:  attachmentTitle,
        attachmentFilename: attachmentFilename,
        attachment: btoaString,
        attachmentType: attachmentFileType,
        badge: this.userInfo.badge,
        createdTime: null,
        securityType: null,
        attachmentComment: attachmentComment,
        username: this.userInfo.surname,
        status: "ACTIVE",
        modifiedBadge: null,
        modifiedComment: null,
        modifiedTime: null
        };
    
        const url = `${MOBILE_ERS_BASE}/insertAttachment`
    
        const response = await axios.post(url, payloadAttachment, CREDS_LOCAL) 

        return await response
    }

    async deleteAttachment (attachmentId, deleteComment){
      const payloadDeleteAttachment = {
        xrefId: this.xref,
        attachmentId: attachmentId,
        modifiedBadge: this.userInfo.badge,
        modifiedComment: deleteComment,
        processType: this.processType
    };

    const url = `${MOBILE_ERS_BASE}/deleteAttachment`
    
    const response = await axios.post(url, payloadDeleteAttachment, CREDS_LOCAL) 

    return await response
    }

    async deactivateAttachment (attachmentId, deactivateComment){
      const payloadDeactivateAttachment = {
        xrefId: this.xref,
        attachmentId: attachmentId,
        modifiedBadge: this.userInfo.badge,
        modifiedComment: deactivateComment,
        processType: this.processType
    };

    const url = `${MOBILE_ERS_BASE}/deactivateAttachment`
    
    const response = await axios.post(url, payloadDeactivateAttachment, CREDS_LOCAL) 

    return await response
    }

    async getAttachmentBlob  (attachmentIdList) {
    
      const payloadAttachmentBlobs = {
          xrefId: this.xref,
          attachmentIds: attachmentIdList,
      };

      const url = `${MOBILE_ERS_BASE}/getAttachmentBlobs`
  
      const response = await axios.post(url, payloadAttachmentBlobs, CREDS_LOCAL) 

      return await response
      }

}
