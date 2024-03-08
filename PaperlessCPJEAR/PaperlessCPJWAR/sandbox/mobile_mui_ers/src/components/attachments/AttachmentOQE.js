const getAttachmentFileType = (fileName) => {

  const fileSplit = fileName.split(".")

  return fileSplit[1]
}

export default class AttachmentOQE {
  constructor(
    attachmentId,
    xref,
    sequence,
    processType,
    routingType,
    userInfo,
    attachment,
    attachmentTitle,
    attachmentComment,
    attachmentFilename,
    attachmentType,
    status,
    modifiedBadge,
    modifiedComment,
    securityType,
    ) {
    this.attachmentId = attachmentId ? attachmentId : 0;
    this.xref = xref ? xref : "";
    this.sequence = sequence ? sequence : "";
    this.processType = processType ? processType : "";
    this.routingType = routingType ? routingType : "";
    this.userInfo = userInfo ? userInfo : "";
    this.attachment = attachment ? attachment : "";
    this.attachmentTitle = attachmentTitle ? attachmentTitle : "";
    this.attachmentComment = attachmentComment ? attachmentComment : "";
    this.attachmentFilename = attachmentFilename ? attachmentFilename : "";
    this.attachmentType = attachmentFilename ? getAttachmentFileType(attachmentFilename) : null;
    this.status = status ? status : "ACTIVE";
    this.modifiedBadge = modifiedBadge ? modifiedBadge : null;
    this.modifiedComment = modifiedComment ? modifiedComment : null;
    this.securityType = securityType ? securityType : "Unclassified";
  }

  getServiceSideFormattedPayload() {

    const btoaString = btoa(this.attachment)
    
    const payloadAttachment = {
      id: {
        xrefId: this.xref,
        attachmentId: this.attachmentId
      },
      xrefSeq: this.sequence,
      routingType: this.routingType,
      processType: this.processType,
      attachmentTitle: this.attachmentTitle,
      attachmentFilename: this.attachmentFilename,
      attachment: null,
      attachmentBlob: btoaString,
      attachmentType: this.attachmentType,
      badge: this.userInfo.badge,
      createdTime: null,
      securityType: this.securityType,
      attachmentComment: this.attachmentComment,
      username: this.userInfo.surname,
      status: this.status,
      modifiedBadge: this.modifiedBadge,
      modifiedComment: this.modifiedComment,
      modifiedTime: null
    };

    return payloadAttachment;
  }

  getFileName() {
    return this.attachmentFilename ? this.attachmentFilename : "";
  }

  getFileTitle() {
    return this.attachmentTitle ? this.attachmentTitle : "";
  }

  getComment() {
    return this.attachmentComment ? this.attachmentComment : "";
  }

}
