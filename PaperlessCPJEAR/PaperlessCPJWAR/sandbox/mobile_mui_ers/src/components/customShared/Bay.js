const showBayData = (info) => {

  debugger
  console.log(info)


  debugger
}

export default class Bay {
  constructor(
    info
  ) {
    this.info = info ? info:"";
    // showBayData(info);

  }

  getJointNum(){
    return this.info ? this.info.jointNum : "";
  }

  getSecondaryID(){
    return this.info ? this.info.secondaryId : "";
  }

  getSecondaryIDExtension(){
    return this.info ? this.info.secondaryIdExt : "";
  }

  getBay1(){
    return this.info ? this.info.secondaryId.substring(0, 9).trim() : "";
  }

  getBay2(){
    debugger
    return this.info ? this.info.secondaryId.substring(10, 18).trim() : "";
  }

  getCode(){
    return this.info ? this.info.secondaryId.substring(18, 19).trim() : "";
  }

  getLevel(){
    return this.info ? this.info.secondaryId.substring(19, 20).trim() : "";
  }

  getCodeWithLevel(){
    return this.info ? this.info.secondaryId.substring(18, 20).trim() : "";
  }


}
