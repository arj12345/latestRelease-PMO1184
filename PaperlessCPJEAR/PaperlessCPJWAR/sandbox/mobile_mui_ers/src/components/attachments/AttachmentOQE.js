// const showBayData = (info) => {

//   console.log(info)

// }


// const btoaString = btoa(attachmentToInsert)

export default class AttachmentOQE {
  constructor(
    xref,
    sequence,
    processType,
    routingType,
    userInfo,
    attachment,
    attachmentTitle,
    attachmentComment,
    attachmentFilename
  ) {
    this.xref = xref ? xref : "";
    this.sequence = sequence ? sequence : "";
    this.processType = processType ? processType : "";
    this.routingType = routingType ? routingType : "";
    this.userInfo = userInfo ? userInfo : "";
    this.attachment = attachment ? attachment : "";
    this.attachmentTitle = attachmentTitle ? attachmentTitle : "";
    this.attachmentComment = attachmentComment ? attachmentComment : "";
    this.attachmentFilename = attachmentFilename ? attachmentFilename : "";
  }

  getServiceSideFormattedPayload() {

    const btoaString = btoa(this.attachment)

    const payloadAttachment = {
      id: {
        xrefId: this.xref,
        attachmentId: 0
      },
      xrefSeq: this.sequence,
      routingType: this.routingType,
      processType: this.processType,
      attachmentTitle: this.attachmentTitle,
      attachmentFilename: this.attachmentFilename,
      attachment: null,
      attachmentType: this.attachmentFileType,
      badge: this.userInfo.badge,
      createdTime: null,
      securityType: null,
      attachmentComment: this.attachmentComment,
      username: this.userInfo.surname,
      status: "ACTIVE",
      modifiedBadge: null,
      modifiedComment: null,
      modifiedTime: null
    };

    return payloadAttachment;
  }

  getJointNum() {
    // return this.info ? this.info.jointNum : "";
  }

  getCode() {
    // return this.info ? this.info.secondaryId.substring(18, 19).trim() : "";
  }

  getLevel() {
    // return this.info ? this.info.secondaryId.substring(19, 20).trim() : "";
  }

  getCodeWithLevel() {
    // return this.info ? this.info.secondaryId.substring(18, 20).trim() : "";
  }


}
