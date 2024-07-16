import { BUTT_WELD } from "../../../constants/Strings";
import { ErsInfo } from "../../../model";
import { getRTType } from "./helpers";
import { getOpto, jsiNoteInvoked } from "./utils";




export default class SpecialConditionsP1 {
    info:ErsInfo;
    rtType: string;
    opto_: boolean;
    note4016_: boolean;
    note4042_: boolean;
    constructor(info: ErsInfo) {
      this.info =  info;
      this.rtType =  getRTType(info);
      this.opto_ = getOpto(info);
      this.note4016_ = jsiNoteInvoked(info, "4016");
      this.note4042_ =  jsiNoteInvoked(info, "4042");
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
      // console.log(`%cSpecial Condition States`, 'color: yellow; background: black; padding: 4px')
      // console.log(`RT Type: ${this.rtType}`)
      // console.log(`OPTO: ${this.opto_}`)
      // console.log(`Joint Num: ${this.getJointNum()}`)
      // console.log(`Lead Trade: ${this.getLeadTrade()}`)
      // console.log(`Butt Weld (WB): ${this.buttWeld()}`)
      // console.log(`4016 Invoked: ${this.note4016_}`)
      // console.log(`4042 Invoked: ${this.note4042_}`)
    }
  
  }
  