// const showBayData = (info) => {

//   console.log(info)

// }

export default class AttachmentOQE {
  constructor(
    xref,
    sequence,
    processType,
    routingType,
    userInfo,
    attachmentToInsert,
    attachmentTitle,
    attachmentComment,
    attachmentFilename
  ) {
    this.xref = xref ? xref : "";
    this.sequence = sequence ? sequence : "";
    this.processType = processType ? processType : "";
    this.routingType = routingType ? routingType : "";
    this.userInfo = userInfo ? userInfo : "";
    this.attachmentToInsert = attachmentToInsert ? attachmentToInsert : "";
    this.attachmentTitle = attachmentTitle ? attachmentTitle : "";
    this.attachmentComment = attachmentComment ? attachmentComment : "";
    this.attachmentFilename = attachmentFilename ? attachmentFilename : "";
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
