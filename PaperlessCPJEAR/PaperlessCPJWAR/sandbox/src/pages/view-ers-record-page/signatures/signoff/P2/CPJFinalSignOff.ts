import { SignatureWithOQESAndFiller } from '../../../../../model';
import { OqeFieldList, OqeFieldListCPJSignOff, PostCpjSignOffParameters } from '../../../../../model/ers/ErsSignoff';
import FinalP1ERSPackage from '../P1/FinalP1ERSPackage';
import FinalP2ERSPackage from './FinalP2ERSPackage';

export default class CPJFinalSignoff {
  xref: string;
  sequence: string;
  signType: string;
  comment: string;
  isJointButtWeld: boolean;
  currentRouting: string;
  processType: string;
  reason_and_cause?: string;
  ccNumber?: string;
  ccReason?: string;
  ccDate?: string;
  ccRemarks?: string;
  constructor(
    xref: string,
    sequence: string,
    signType: string,
    comment: string,
    isJointButtWeld: boolean,
    currentRouting: string, //Used along with Partial Cut Chit to determine if NDT Disposition oqe should be "R" or blank. On P2 Final Sign it should be COMPLETE and oqe will be set to "A"
    processType: string,
    reason_and_cause?: string,
    ccNumber?: string,
    ccReason?: string,
    ccDate?: string,
    ccRemarks?: string
  ) {
    this.xref = xref;
    this.sequence = sequence;
    this.signType = signType;
    this.comment = comment;
    this.isJointButtWeld = isJointButtWeld;
    this.currentRouting = currentRouting;
    this.processType = processType;
    this.reason_and_cause = reason_and_cause;
    this.ccNumber = ccNumber;
    this.ccReason = ccReason;
    this.ccDate = ccDate;
    this.ccRemarks = ccRemarks;
  }

  getOqeFieldListForProcessType = (allCPJSignatures: SignatureWithOQESAndFiller[]): OqeFieldListCPJSignOff => {
    if (this.processType === 'P1') {
      const finalP1Package = new FinalP1ERSPackage(allCPJSignatures, this.isJointButtWeld, this.signType);
      return {
        oqeField: [
          { labelName: 'Rev Used', legacyName: 'Rev Used', required: 'T', value: '', length: '3', sequence: '1' },
          { labelName: 'Weld Proc Rev', legacyName: 'Weld Proc Rev', required: 'T', value: finalP1Package.getMotherHoodRev(), length: '2', sequence: '2' },
          { labelName: 'MQS ID 1', legacyName: 'MQS ID 1', required: 'T', value: finalP1Package.getMQSID1(), length: '22', sequence: '3' },
          { labelName: 'MQS ID 2', legacyName: 'MQS ID 2', required: 'T', value: finalP1Package.getMQSID2(), length: '22', sequence: '4' },
          { labelName: 'Fitter Badge', legacyName: 'Fitter Badge', required: 'T', value: finalP1Package.getFitterBadge(), length: '9', sequence: '5' },
          { labelName: 'MV Badge', legacyName: 'MV Badge', required: 'T', value: finalP1Package.getMVBadge(), length: '9', sequence: '6' },
          { labelName: 'PT RPR', legacyName: 'PT RPR', required: 'T', value: finalP1Package.getPT_RPR(), length: '1', sequence: '7' },
          { labelName: 'Compl Loc', legacyName: 'Compl Loc', required: 'T', value: finalP1Package.getCompletionLocation(), length: '1', sequence: '8' },
          { labelName: 'Filler Material 1', legacyName: 'Filler Material 1', required: 'T', value: finalP1Package.getFillerMaterial1(), length: '22', sequence: '9' },
          { labelName: 'Welder 1', legacyName: 'Welder 1', required: 'T', value: finalP1Package.getWelderBadge1(), length: '9', sequence: '10' },
          { labelName: 'Welder 2', legacyName: 'Welder 2', required: 'T', value: finalP1Package.getWelderBadge2(), length: '9', sequence: '11' },
          { labelName: 'Welder 3', legacyName: 'Welder 3', required: 'T', value: finalP1Package.getWelderBadge3(), length: '9', sequence: '12' },
          { labelName: 'Welder 4', legacyName: 'Welder 4', required: 'T', value: finalP1Package.getWelderBadge4(), length: '9', sequence: '13' },
          { labelName: 'Welder 5', legacyName: 'Welder 5', required: 'T', value: finalP1Package.getWelderBadge5(), length: '9', sequence: '14' },
          { labelName: 'Welder 6', legacyName: 'Welder 6', required: 'T', value: finalP1Package.getWelderBadge6(), length: '9', sequence: '15' },
          { labelName: 'GT 6', legacyName: 'GT 6', required: 'T', value: finalP1Package.getGreaterThanSixWelders(), length: '1', sequence: '16' },
          { labelName: 'Root NDT', legacyName: 'Root NDT', required: 'T', value: finalP1Package.getRootNDT(), length: '2', sequence: '17' },
          { labelName: 'Final NDT', legacyName: 'Final NDT', required: 'T', value: finalP1Package.getFinalNDT(), length: '2', sequence: '18' },
          { labelName: 'Final VT NDT', legacyName: 'Final VT NDT', required: 'T', value: finalP1Package.getFinalVTNDT(), length: '2', sequence: '19' },
          { labelName: 'Final Insp Badge', legacyName: 'Final Insp Badge', required: 'T', value: finalP1Package.getFinalInspectionBadge(), length: '9', sequence: '20' },
          { labelName: 'NDT Disp', legacyName: 'NDT Disp', required: 'T', value: finalP1Package.getNDTDisp(this.currentRouting), length: '1', sequence: '21' },
          { labelName: 'ID OK', legacyName: 'ID OK', required: 'T', value: finalP1Package.getFinalIdOk(), length: '1', sequence: '22' },
          { labelName: 'GTA', legacyName: 'GTA', required: 'T', value: '', length: '1', sequence: '23' },
          { labelName: 'NDT Disp Date', legacyName: 'NDT Disp Date', required: 'T', value: finalP1Package.getFinalNDTDispositionDate(), length: '10', sequence: '24' },
          { labelName: 'RT Deg Act', legacyName: 'RT Deg Act', required: 'T', value: finalP1Package.getRTDegrees(), length: '3', sequence: '25' },
          { labelName: 'Sold Date', legacyName: 'Sold Date', required: 'T', value: finalP1Package.getSoldDate(), length: '10', sequence: '26' },
          { labelName: 'RT Disp', legacyName: 'RT Disp', required: 'T', value: finalP1Package.getRTDisposition(), length: '1', sequence: '27' },
          { labelName: 'RT Disp Date', legacyName: 'RT Disp Date', required: 'T', value: '', length: '10', sequence: '28' },
          { labelName: 'Viewer', legacyName: 'Viewer', required: 'T', value: finalP1Package.getRTViewerBadge(), length: '9', sequence: '29' },
          { labelName: 'RT Defect 1', legacyName: 'RT Defect 1', required: 'T', value: finalP1Package.getDefect1(), length: '4', sequence: '30' },
          { labelName: 'RT Defect 2', legacyName: 'RT Defect 2', required: 'T', value: finalP1Package.getDefect2(), length: '4', sequence: '31' },
          { labelName: 'RT Defect 3', legacyName: 'RT Defect 3', required: 'T', value: finalP1Package.getDefect3(), length: '4', sequence: '32' },
          { labelName: 'RT Defect 4', legacyName: 'RT Defect 4', required: 'T', value: finalP1Package.getDefect4(), length: '4', sequence: '33' },
          { labelName: 'RT Defect 5', legacyName: 'RT Defect 5', required: 'T', value: finalP1Package.getDefect5(), length: '4', sequence: '34' },
          { labelName: 'Shooter', legacyName: 'Shooter', required: 'T', value: finalP1Package.getRTShooterBadge(), length: '9', sequence: '35' },
          { labelName: 'Shot 1', legacyName: 'Shot 1', required: 'T', value: finalP1Package.getShot1(), length: '2', sequence: '36' },
          { labelName: 'Shot 2', legacyName: 'Shot 2', required: 'T', value: '', length: '2', sequence: '37' },
          { labelName: 'Shot 3', legacyName: 'Shot 3', required: 'T', value: '', length: '2', sequence: '38' },
          { labelName: 'Reshoot Badge 1', legacyName: 'Reshoot Badge 1', required: 'T', value: '', length: '9', sequence: '39' },
          { labelName: 'Reshoot Reason 1', legacyName: 'Reshoot Reason 1', required: 'T', value: '', length: '1', sequence: '40' },
          { labelName: 'Reshoot Badge 2', legacyName: 'Reshoot Badge 1', required: 'T', value: '', length: '9', sequence: '41' },
          { labelName: 'Reshoot Reason 2', legacyName: 'Reshoot Reason 2', required: 'T', value: '', length: '1', sequence: '42' },
          { labelName: 'GT 2 Reshoots', legacyName: 'GT 2 Reshoots', required: 'T', value: '', length: '1', sequence: '43' },
          { labelName: 'Grinder Badge', legacyName: 'Grinder Badge', required: 'T', value: '', length: '9', sequence: '44' },
          { labelName: 'Grinder Req', legacyName: 'Grinder Req', required: 'T', value: '', length: '1', sequence: '45' },
          { labelName: 'CC Num', legacyName: 'CC Num', required: 'T', value: this.signType.toUpperCase() === 'PARTIAL' ? this.ccNumber || '' : '', length: '6', sequence: '46' },
          { labelName: 'Cut Reason', legacyName: 'Cut Reason', required: 'T', value: this.signType.toUpperCase() === 'PARTIAL' ? this.ccReason || '' : '', length: '4', sequence: '47' }, //Only get on Partial for CC
          { labelName: 'Cut Date', legacyName: 'Cut Date', required: 'T', value: this.signType.toUpperCase() === 'PARTIAL' ? this.ccDate || '' : '', length: '10', sequence: '48' }, //Only get on Partial for CC
          { labelName: 'Kick Reason', legacyName: 'Kick Reason', required: 'T', value: finalP1Package.getKickReason(), length: '10', sequence: '49' },
          { labelName: 'Kick Dept 1', legacyName: 'Kick Dept 1', required: 'T', value: finalP1Package.getKickDept1(), length: '3', sequence: '50' },
          { labelName: 'Kick Dept 2', legacyName: 'Kick Dept 2', required: 'T', value: finalP1Package.getKickDept2(), length: '3', sequence: '51' },
          { labelName: 'Additional Information', legacyName: 'INFO', required: 'F', value: this.signType.toUpperCase() === 'PARTIAL' ? this.ccRemarks || '' : '', length: '200', sequence: '52' },
          { labelName: 'Reject Document', legacyName: 'UserDefinedElem', required: 'F', value: '', length: '20', sequence: '53' },
        ],
      };
    } else {
      const finalP2Package = new FinalP2ERSPackage(allCPJSignatures, this.isJointButtWeld, this.signType);
      return {
        oqeField: [
          { labelName: 'Rev Used', legacyName: 'Rev Used', required: 'T', value: finalP2Package.getRevUsed(), length: '3', sequence: '1' },
          { labelName: 'Weld Proc Rev', legacyName: 'Weld Proc Rev', required: 'T', value: finalP2Package.getMotherHoodRev(), length: '2', sequence: '2' },
          { labelName: 'MQS ID 1', legacyName: 'MQS ID 1', required: 'T', value: '', length: '22', sequence: '3' },
          { labelName: 'MQS ID 2', legacyName: 'MQS ID 2', required: 'T', value: '', length: '22', sequence: '4' },
          { labelName: 'Fitter Badge', legacyName: 'Fitter Badge', required: 'T', value: finalP2Package.getFitterBadge(), length: '9', sequence: '5' },
          { labelName: 'MV Badge', legacyName: 'MV Badge', required: 'T', value: '', length: '9', sequence: '6' },
          { labelName: 'PT RPR', legacyName: 'PT RPR', required: 'T', value: '', length: '1', sequence: '7' },
          { labelName: 'Compl Loc', legacyName: 'Compl Loc', required: 'T', value: finalP2Package.getCompletionLocation(), length: '1', sequence: '8' },
          { labelName: 'Filler Material 1', legacyName: 'Filler Material 1', required: ' ', value: finalP2Package.getFillerMaterial1(), length: '22', sequence: '9' },
          { labelName: 'Welder 1', legacyName: 'Welder 1', required: 'T', value: finalP2Package.getWelderBadge1(), length: '9', sequence: '10' },
          { labelName: 'Welder 2', legacyName: 'Welder 2', required: 'T', value: finalP2Package.getWelderBadge2(), length: '9', sequence: '11' },
          { labelName: 'Welder 3', legacyName: 'Welder 3', required: 'T', value: finalP2Package.getWelderBadge3(), length: '9', sequence: '12' },
          { labelName: 'Welder 4', legacyName: 'Welder 4', required: 'T', value: finalP2Package.getWelderBadge4(), length: '9', sequence: '13' },
          { labelName: 'Welder 5', legacyName: 'Welder 5', required: 'T', value: finalP2Package.getWelderBadge5(), length: '9', sequence: '14' },
          { labelName: 'Welder 6', legacyName: 'Welder 6', required: 'T', value: finalP2Package.getWelderBadge6(), length: '9', sequence: '15' },
          { labelName: 'GT 6', legacyName: 'GT 6', required: 'T', value: finalP2Package.getGreaterThanSixWelders(), length: '1', sequence: '16' },
          { labelName: 'Root NDT', legacyName: 'Root NDT', required: 'T', value: finalP2Package.getRootNDT(), length: '2', sequence: '17' },
          { labelName: 'Final NDT', legacyName: 'Final NDT', required: 'T', value: finalP2Package.getFinalNDT(), length: '2', sequence: '18' },
          { labelName: 'Final VT NDT', legacyName: 'Final VT NDT', required: 'T', value: finalP2Package.getFinalVTNDT(), length: '2', sequence: '19' },
          { labelName: 'Final Insp Badge', legacyName: 'Final Insp Badge', required: 'T', value: finalP2Package.getFinalInspectionBadge(), length: '9', sequence: '20' },
          { labelName: 'NDT Disp', legacyName: 'NDT Disp', required: 'T', value: finalP2Package.getNDTDisp(this.currentRouting), length: '1', sequence: '21' },
          { labelName: 'ID OK', legacyName: 'ID OK', required: 'T', value: finalP2Package.getFinalIdOk(), length: '1', sequence: '22' },
          { labelName: 'GTA', legacyName: 'GTA', required: 'T', value: '', length: '1', sequence: '23' },
          { labelName: 'NDT Disp Date', legacyName: 'NDT Disp Date', required: 'T', value: finalP2Package.getFinalNDTDispositionDate(), length: '10', sequence: '24' },
          { labelName: 'RT Deg Act', legacyName: 'RT Deg Act', required: 'T', value: '', length: '3', sequence: '25' },
          { labelName: 'Sold Date', legacyName: 'Sold Date', required: 'T', value: finalP2Package.getSoldDate(), length: '10', sequence: '26' },
          { labelName: 'RT Disp', legacyName: 'RT Disp', required: 'T', value: '', length: '1', sequence: '27' },
          { labelName: 'RT Disp Date', legacyName: 'RT Disp Date', required: 'T', value: '', length: '10', sequence: '28' },
          { labelName: 'Viewer', legacyName: 'Viewer', required: 'T', value: '', length: '9', sequence: '29' },
          { labelName: 'RT Defect 1', legacyName: 'RT Defect 1', required: 'T', value: '', length: '4', sequence: '30' },
          { labelName: 'RT Defect 2', legacyName: 'RT Defect 2', required: 'T', value: '', length: '4', sequence: '31' },
          { labelName: 'RT Defect 3', legacyName: 'RT Defect 3', required: 'T', value: '', length: '4', sequence: '32' },
          { labelName: 'RT Defect 4', legacyName: 'RT Defect 4', required: 'T', value: '', length: '4', sequence: '33' },
          { labelName: 'RT Defect 5', legacyName: 'RT Defect 5', required: 'T', value: '', length: '4', sequence: '34' },
          { labelName: 'Shooter', legacyName: 'Shooter', required: 'T', value: '', length: '9', sequence: '35' },
          { labelName: 'Shot 1', legacyName: 'Shot 1', required: 'T', value: '', length: '2', sequence: '36' },
          { labelName: 'Shot 2', legacyName: 'Shot 2', required: 'T', value: '', length: '2', sequence: '37' },
          { labelName: 'Shot 3', legacyName: 'Shot 3', required: 'T', value: '', length: '2', sequence: '38' },
          { labelName: 'Reshoot Badge 1', legacyName: 'Reshoot Badge 1', required: 'T', value: '', length: '9', sequence: '39' },
          { labelName: 'Reshoot Reason 1', legacyName: 'Reshoot Reason 1', required: 'T', value: '', length: '1', sequence: '40' },
          { labelName: 'Reshoot Badge 2', legacyName: 'Reshoot Badge 1', required: 'T', value: '', length: '9', sequence: '41' },
          { labelName: 'Reshoot Reason 2', legacyName: 'Reshoot Reason 2', required: 'T', value: '', length: '1', sequence: '42' },
          { labelName: 'GT 2 Reshoots', legacyName: 'GT 2 Reshoots', required: 'T', value: '', length: '1', sequence: '43' },
          { labelName: 'Grinder Badge', legacyName: 'Grinder Badge', required: 'T', value: '', length: '9', sequence: '44' },
          { labelName: 'Grinder Req', legacyName: 'Grinder Req', required: 'T', value: '', length: '1', sequence: '45' },
          { labelName: 'CC Num', legacyName: 'CC Num', required: 'T', value: this.signType.toUpperCase() === 'PARTIAL' ? this.ccNumber || '' : '', length: '6', sequence: '46' },
          { labelName: 'Cut Reason', legacyName: 'Cut Reason', required: 'T', value: this.signType.toUpperCase() === 'PARTIAL' ? this.ccReason || '' : '', length: '4', sequence: '47' }, //Only get on Partial for CC
          { labelName: 'Cut Date', legacyName: 'Cut Date', required: 'T', value: this.signType.toUpperCase() === 'PARTIAL' ? this.ccDate || '' : '', length: '10', sequence: '48' }, //Only get on Partial for CC
          { labelName: 'Kick Reason', legacyName: 'Kick Reason', required: 'T', value: '', length: '10', sequence: '49' },
          { labelName: 'Kick Dept 1', legacyName: 'Kick Dept 1', required: 'T', value: '', length: '3', sequence: '50' },
          { labelName: 'Kick Dept 2', legacyName: 'Kick Dept 2', required: 'T', value: '', length: '3', sequence: '51' },
          { labelName: 'Additional Information', legacyName: 'INFO', required: 'F', value: this.signType.toUpperCase() === 'PARTIAL' ? this.ccRemarks || '' : '', length: '200', sequence: '52' },
          { labelName: 'Reject Document', legacyName: 'UserDefinedElem', required: 'F', value: '', length: '20', sequence: '53' },
        ],
      };
    }
  };

  getCpjPayload(allCPJSignatures: SignatureWithOQESAndFiller[]): PostCpjSignOffParameters {
    return {
      signoffOption: this.signType,
      comment: this.comment,
      oqeFieldList: this.getOqeFieldListForProcessType(allCPJSignatures),
    };
  }

  //   set setSignatures (allCPJSignatures: SignatureWithOQESAndFiller[])  {
  //     this.cpjSignatures = allCPJSignatures;
  //   };

  //   async sign() {

  //     console.log("***** BEGIN FINAL ERS Signoff *******")

  //     const allCPJSignsResponse = await axios
  //       .get(`${MOBILE_ERS_BASE}/getSignatures/${this.xref}/${this.sequence}`, CREDS_LOCAL)

  //     console.log("Step 1: get CPJ Signatures Response")
  //     console.log(allCPJSignsResponse);

  //     const allCPJSignatures = await allCPJSignsResponse.data.data;

  //     // console.log("All Signatures: " + finalP2Package.getAllSignatures());
  //     // console.log("MotherHoodRev: " + finalP2Package.getMotherHoodRev());

  //     const cpjSignPayload = {
  //       signoffOption: this.signType,
  //       comment: this.comment,
  //       oqeFieldList: this.getOqeFieldListForProcessType(allCPJSignatures)
  //     };
  //     const ersFinalSignoff = await axios.post(`${EBDT_BASE}/rest/cpj/signature/signoff/${this.xref}`, cpjSignPayload)
  //     console.log("Step 2: ERS DXC Signoff Service to send OQE data")
  //     console.log(ersFinalSignoff);

  //     //Have to be careful here since a Failed Service call can still return 200 and StatusText = "OK".  Need deeper check to determine if FINAL Sign ERS Service really did "Succes" or Failed.
  //     if (ersFinalSignoff.data.status !== "Success") {
  //       throw new Error(ersFinalSignoff.data.description);
  //     }

  //     //Only execute step 3 of setting nextJob to COMPLM if this is a sign on FINAL NDT routing for P2 OR a sign on Records Review for P1
  //     // Partial signs being called from Cut Chit will not require this step to be executed.
  //     if (this.signType === "Sign") {
  //       let nextJob = "COMPLM"

  //       if(this.currentRouting === "FILE RT FILM PACKS" && this.processType === "P1"){
  //         nextJob = "RTFile"
  //       }

  //       const urlAndPayload = getURLAndPayload(this.processType, this.xref,this.sequence,"SOLD", nextJob)
  //       const url = urlAndPayload.url
  //       const finalNextJobPayload = urlAndPayload.payload

  //       const ersSetNextJobOnFinalSign = await axios.post(url, finalNextJobPayload)
  //       console.log("Step 3: Set CPJ Status to SOLD and NextJob to COMPLM")
  //       console.log(ersSetNextJobOnFinalSign);
  //     }

  //     return ersFinalSignoff;
  //   }
}
