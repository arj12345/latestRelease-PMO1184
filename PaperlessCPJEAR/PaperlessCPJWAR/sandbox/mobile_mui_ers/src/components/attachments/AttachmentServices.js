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

  //   // debugger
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

      // let testByteArray = convertImage(ORPImage)
  
      // let blob = new Blob([ORPImage], {type: 'image/png'});
  
      // let reader = new FileReader();
      // reader.readAsDataURL(blob);
      // let passIn = reader.result;
  
        const btoaString = btoa(attachmentToInsert)
    
        console.log("BTOA")
        console.log(btoaString)
    
        // const buffer = new ArrayBuffer(ORPImage)
        // const bufferTest = new Uint8Array(buffer)
        // console.log("BUFFER")
        // console.log(buffer)
        // console.log("BUFFERTEST")
        // console.log(bufferTest)
    
        const payloadAttachment = {
        id: {
            xrefId: this.xref,
            attachmentId: 0
        },
        xrefSeq: this.sequence,
        routingType: this.routingType,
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
    
        // return axios
        // .post(url, payloadAttachment)
        // .then(response => {
        //     console.log(response.data);
        // })
        // .catch(e => {
        //     console.log(e);
        // });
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

    // const url = "/Mobile_ERS/rest/deleteAttachment";

    // return axios
    // .post(url, payloadDeleteAttachment)
    // .then(response => {
    //     console.log(response.data);
    // })
    // .catch(e => {
    //     console.log(e);
    // });

    const url = `${MOBILE_ERS_BASE}/deleteAttachment`
    
    const response = await axios.post(url, payloadDeleteAttachment, CREDS_LOCAL) 

    return await response
    }

}
