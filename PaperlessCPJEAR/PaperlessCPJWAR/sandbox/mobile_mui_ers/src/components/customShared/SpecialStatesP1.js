import { getRTType } from "../helpers/rtChecker";
import { BUTT_WELD } from "../../Constants";

const getOpto = (info) => {

  const ic2 = info.ic2 && info.ic2.trim();
  const jointNumber = info.jointNum && info.jointNum.trim();
  const finalJointNumChar = jointNumber.charAt(jointNumber.length - 1)

  if (ic2 === "OPTO" || finalJointNumChar.toUpperCase() === "E") {
    return true
  }
  else {
    return false;
  }
}

const jsiNoteInvoked = (info, note) => {

  const jsi1 = info.jsiRemarks1;
  const jsi2 = info.jsiRemarks2;
  const jsi3 = info.jsiRemarks3;
  const allJSIRemarks = jsi1 + jsi2 + jsi3;

  if (allJSIRemarks.includes(note)) {
    return true
  }
  else {
    return false;
  }
}

export default class SpecialConditionsP1 {
  constructor(info) {
    this.info = info ? info : "";
    this.rtType = info && getRTType(info);
    this.opto_ = info && getOpto(info);
    this.note4016_ = info && jsiNoteInvoked(info, "4016");
    this.note4042_ = info && jsiNoteInvoked(info, "4042");
  }

  getRTType() {
    return this.rtType;
  }

  getLeadTrade(){
    return this.info&&this.info.leadTrade;
  }

  buttWeld() {
    return this.info.jointType === BUTT_WELD ? true : false;
  }

  opto() {
    return this.opto_;
  }

  note4016() {
    return this.note4016_;
  }

  note4042() {
    return this.note4042_;
  }

  getJointNum() {
    return this.info ? this.info.jointNum : "";
  }

  getSecondaryID() {
    return this.info ? this.info.secondaryId : "";
  }

  getSecondaryIDExtension() {
    return this.info ? this.info.secondaryIdExt : "";
  }


  currentStates() {
    console.log(`%cSpecial Condition States`, 'color: yellow; background: black; padding: 4px')
    console.log(`RT Type: ${this.rtType}`)
    console.log(`OPTO: ${this.opto_}`)
    console.log(`Joint Num: ${this.getJointNum()}`)
    console.log(`Lead Trade: ${this.getLeadTrade()}`)
    console.log(`Butt Weld (WB): ${this.buttWeld()}`)
    console.log(`4016 Invoked: ${this.note4016_}`)
    console.log(`4042 Invoked: ${this.note4042_}`)
  }

}
