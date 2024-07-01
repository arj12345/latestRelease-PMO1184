
//CGOLDM-2017 - configurable weld procedure checks.  Turn on/off by setting below values in validation fields rules of Authorization table.
//This should map to Mobile ERS Authorization table within the Validion Checks Field.
//Make sure that the below constants values match with the routing validation rules and CPJ signs will run through respective checks.

//e.g. 
//{
//    "validations": ["CORNERSTONE",  "WELDER_QUALIFIED"]
//   }

import {
  AUTHORIZATION_TABLE_MIC_VALIDATION,
  AUTHORIZATION_TABLE_WP_VALIDATION,
  P1_PT_MT_KICK_CORRECTED, P1_ROOT_KICK_CORRECTED, P2_REFIT, P2_ROOT_UNSAT_CORRECTED,
  PROCESS_TYPES
} from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe, User } from "../../../../model";
import { ValidateCpjPqsParameters, WelderQualInput, WelderQualParameters } from "../../../../model/ers/Ers";
import { RequiredValidations } from "../../../../model/internal/Miscellaneous";
import { getCpjMic, updateCpjWeldQual, validateCpjPqs } from "../../../../redux/actions";
import { DispatchType } from "../../../../redux/store";
import { ErrorsAndWarnings, ErrorType, WarningType } from "../SignRoutingStepDrawer";

export const welderQualValidationRequired = (requiredValidations: RequiredValidations[]) => {

  let welderQualificationRequired = false;

  requiredValidations && requiredValidations.forEach((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {

      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.forEach((vdl: string) => {
        console.log(vdl)
        if (vdl === AUTHORIZATION_TABLE_WP_VALIDATION.WELDER_QUALIFIED) {
          welderQualificationRequired = true
        }
      })
    }
  })

  return welderQualificationRequired;
};

export const getWeldProceduresQualificationErrors = async (dispatch: DispatchType, userBadge: string, ersDetails: ErsDetails, allProcedures: boolean) => {

  let errorMessage = `It appears that you're not qualified for any ${allProcedures ? "selectable" : "of the selected"} Technique Sheets.`

  try {

    const weldProcs = allProcedures ? ersDetails.weldProcs?.filter(wp => wp?.wp_tech_sht?.trim() !== "NO PROC") : ersDetails.weldProcs?.filter(wp => wp.wp_selected === "S" || wp.wp_selected === "M")

    const weldProcsInput: WelderQualInput[] = weldProcs?.map((wp) => {
      return {
        welderbadge: userBadge,
        weldtechniquesheet: wp?.wp_tech_sht?.trim(),
        weldrevision: wp?.wp_revision?.trim(),
        ship: ersDetails.hull,
        joint: ersDetails.jointNum

      }
    }) ?? [];

    const payload: WelderQualParameters = {
      weldqualinputlist: weldProcsInput,
    };

    const response = await dispatch(updateCpjWeldQual({ cancelTokenSource: null, forceRefresh: true }, payload))

    const weldQualList = response?.weldqualoutputlist;

    if (weldQualList === null || weldQualList === undefined) {
      errorMessage = ""
    }
    else {
      weldQualList.forEach((wq: any) => {
        if (wq.isqualified) {
          errorMessage = ""
        }
      })
    }
  }
  catch (error: any) {
    errorMessage = "Errors validating using the welder qualifications service: " + error?.message
  }

  return errorMessage;
}

export const validateRefitOrCorrectedWelderQuals = async (dispatch: DispatchType, userInfo: User, ersDetails: ErsDetails, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, signatureNonStructuralForm: RoutingTypeOqe[], allProcedures: boolean, errorsAndWarnings: ErrorsAndWarnings, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean, currentRouting: string) => {

  let errorMessage = `It appears that you're not qualified for any ${allProcedures ? "selectable" : "of the selected"} Technique Sheets.`

  try {
    const newMaterialMember1 = signatureNonStructuralForm.filter((oqe) => oqe.oqe === "NEW_MATERIAL_MEMBER1")
    const newMaterialMember2 = signatureNonStructuralForm.filter((oqe) => oqe.oqe === "NEW_MATERIAL_MEMBER2")

    if ((currentRouting === P2_REFIT && (newMaterialMember1[0]?.value === "NO" || newMaterialMember2[0]?.value === "NO")) || (currentRouting === P1_ROOT_KICK_CORRECTED || currentRouting === P2_ROOT_UNSAT_CORRECTED)) {

      const weldProcs = allProcedures ? ersDetails.weldProcs?.filter(wp => wp?.wp_tech_sht?.trim() !== "NO PROC") : ersDetails.weldProcs?.filter(wp => wp.wp_selected === "S" || wp.wp_selected === "M")

      const weldProcsInput: WelderQualInput[] = weldProcs?.map((wp) => {
        return {
          welderbadge: userInfo.badge,
          weldtechniquesheet: wp?.wp_tech_sht?.trim(),
          weldrevision: wp?.wp_revision?.trim(),
          ship: ersDetails.hull,
          joint: ersDetails.jointNum

        }
      }) ?? [];

      const payload: WelderQualParameters = {
        weldqualinputlist: weldProcsInput,
      };

      const response = await dispatch(updateCpjWeldQual({ cancelTokenSource: null, forceRefresh: true }, payload))

      const weldQualList = response?.weldqualoutputlist;

      if (weldQualList === null || weldQualList === undefined) {
        errorMessage = ""
      }
      else {
        weldQualList.forEach((wq: any) => {
          if (wq.isqualified) {
            errorMessage = ""
          }
        })
      }
    }
    else {
      errorMessage = ""  //If User did not select NO for both new material members 1 and 2 then return no errors. Or if we are not on the root corrected routings
    }
  }
  catch (error: any) {
    errorMessage = "Errors validating using the welder qualifications service: " + error?.message
  }

  if (errorMessage?.length > 0) {

    if (isSuper) {
      setWarnings((prev) => ({ ...prev, [`${currentRouting}_WELD_QUAL_WARNING`]: errorMessage }));
      errorsAndWarnings.warnings = true
    }
    else {
      const key = currentRouting === P2_REFIT ? "IS_THIS_REFIT" : "WELDING_REQUIRED"
      setErrors((prev) => ({ ...prev, [key]: errorMessage }));
      errorsAndWarnings.errors = true
    }

    // setErrors((prev) => ({ ...prev, "NEW_MATERIAL_MEMBER1": errorMessage }));
    // setErrors((prev) => ({ ...prev, "NEW_MATERIAL_MEMBER2": errorMessage }));
  }

  //errorsAndWarnings.errors = !!errorMessage
}

export const validateWelderQuals = async (dispatch: DispatchType, userInfo: User, ersDetails: ErsDetails, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, signatureNonStructuralForm: RoutingTypeOqe[], allProcedures: boolean, errorsAndWarnings: ErrorsAndWarnings, setWarnings: React.Dispatch<React.SetStateAction<WarningType>>, isSuper: boolean) => {

  let techSheetErrorMessage = ""
  let techSheetRevErrorMessage = ""

  try {

    //For each routing sign we can only have one each of the below OQEs neeed for welder qual validation
    const techniqueSheet = signatureNonStructuralForm.filter((oqe) => oqe.oqe === "TECH_SHEET")
    const techniqueSheetRev = signatureNonStructuralForm.filter((oqe) => oqe.oqe === "TECH_SHEET_REV")

    const weldProcs = allProcedures ? ersDetails.weldProcs?.filter(wp => wp?.wp_tech_sht?.trim() !== "NO PROC") : ersDetails.weldProcs?.filter(wp => wp.wp_selected === "S" || wp.wp_selected === "M")

    const matchingWeldProcsForSheet = weldProcs && weldProcs.filter(wp => wp?.wp_tech_sht?.trim() === techniqueSheet[0]?.value?.toUpperCase())

    const matchingWeldProcsForSheetAndRev = weldProcs && weldProcs.filter(wp => wp?.wp_tech_sht?.trim() === techniqueSheet[0]?.value?.toUpperCase() && wp?.wp_revision?.trim() === techniqueSheetRev[0]?.value?.toUpperCase())

    //First highest priority check to see if there is at least one selected weld procedure.  Welder qualification validation must be done on the selected procedures only.
    if (weldProcs?.length === 0) {
      techSheetErrorMessage = "No Weld Procedures have been selected for this xref and sequence. Check to see if one was selected (ACT = 'S' or 'M')"
    }
    else if (matchingWeldProcsForSheetAndRev?.length === 0) {  //User did not type in a technique sheet and rev that matches one from the current Weld Procedures xref page
      if(matchingWeldProcsForSheet?.length !== 0){
        techSheetRevErrorMessage = "Invalid Technique Sheet Rev" //if the sheet matches but the rev does not
      }
      else{
        techSheetErrorMessage = "Invalid Technique Sheet"
        techSheetRevErrorMessage = "Invalid Technique Sheet Rev"
      }
    }
    else {

      const weldProcsInput: WelderQualInput[] =
        [{
          welderbadge: userInfo.badge,
          weldtechniquesheet: techniqueSheet[0]?.value,
          weldrevision: techniqueSheetRev[0]?.value,
          ship: ersDetails.hull,
          joint: ersDetails.jointNum

        }]

      const payload: WelderQualParameters = {
        weldqualinputlist: weldProcsInput,
      };

      const response = await dispatch(updateCpjWeldQual({ cancelTokenSource: null, forceRefresh: true }, payload))

      if (response.status.status === "Failed") {
        techSheetErrorMessage = response.status.description
      }
      else {
        const weldQualList = response?.weldqualoutputlist;
        if (!weldQualList[0].isqualified) {
          techSheetErrorMessage = "You're unqualified for this Technique Sheet"
        }
      }
    }
  }
  catch (error: any) {
    techSheetErrorMessage = "Errors validating using the welder qualifications service: " + error?.message
  }

  if (techSheetErrorMessage?.length > 0) {
    if (isSuper) {
      setWarnings((prev) => ({ ...prev, "TECH_SHEET": techSheetErrorMessage }));
      errorsAndWarnings.warnings = true
    }
    else {
      setErrors((prev) => ({ ...prev, "TECH_SHEET": techSheetErrorMessage }));
      errorsAndWarnings.errors = true
    }
  }

  if (techSheetRevErrorMessage?.length > 0) {
    if (isSuper) {
      setWarnings((prev) => ({ ...prev, "TECH_SHEET_REV": techSheetRevErrorMessage }));
      errorsAndWarnings.warnings = true
    }
    else {
      setErrors((prev) => ({ ...prev, "TECH_SHEET_REV": techSheetRevErrorMessage }));
      errorsAndWarnings.errors = true
    }
  }

  //errorsAndWarnings.errors = !!techSheetErrorMessage
  // return {errors: false, warnings: !!techSheetErrorMessage, superUserStop: false};  //TODO Used to bypass tech sheet/rev error checks
}


//Check currently needed on routings REFIT
export const selectedTechSheetQualifiedRefit = (requiredValidations: RequiredValidations[]) => {

  let welderQualificationRequired = false;

  requiredValidations && requiredValidations.forEach((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {

      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.forEach((vdl: string) => {
        console.log(vdl)
        if (vdl === AUTHORIZATION_TABLE_WP_VALIDATION.REFIT_SELECTED_TECH_SHEET_QUALIFIED) {
          welderQualificationRequired = true
        }
      })
    }
  })

  return welderQualificationRequired;
};



export const getRequiredValidationForWeldProcedures = (requiredValidations: RequiredValidations[]) => {
  let requiredValidationType

  requiredValidations && requiredValidations.forEach((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {
      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.forEach((vdl: string) => {
        console.log(vdl)
        switch (vdl) {
          case (AUTHORIZATION_TABLE_WP_VALIDATION.SELECTED_TECH_SHEET_QUALIFIED):
            requiredValidationType = AUTHORIZATION_TABLE_WP_VALIDATION.SELECTED_TECH_SHEET_QUALIFIED
            break;
          case (AUTHORIZATION_TABLE_WP_VALIDATION.ALL_SELECTABLE_TECH_SHEET_QUALIFIED):
            requiredValidationType = AUTHORIZATION_TABLE_WP_VALIDATION.ALL_SELECTABLE_TECH_SHEET_QUALIFIED
            break;
          // case (AUTHORIZATION_TABLE_WP_VALIDATION.REFIT_SELECTED_TECH_SHEET_QUALIFIED):  //Check needs to happen on REFIT even though there will be no tech sheet/tech rev OQE.  Checks that "NO" is true on at least one of new material for member
          //   requiredValidationType = AUTHORIZATION_TABLE_WP_VALIDATION.REFIT_SELECTED_TECH_SHEET_QUALIFIED
          //   break;
          // case (AUTHORIZATION_TABLE_WP_VALIDATION.ROOT_CORRECTED_SELECTABLE_TECH_SHEET_QUALIFIED):
          //   requiredValidationType = AUTHORIZATION_TABLE_WP_VALIDATION.ROOT_CORRECTED_SELECTABLE_TECH_SHEET_QUALIFIED
          //   break;
          case (AUTHORIZATION_TABLE_WP_VALIDATION.WELDER_QUALIFIED):
            requiredValidationType = AUTHORIZATION_TABLE_WP_VALIDATION.WELDER_QUALIFIED
            break;
        }
      })
    }
  })

  return requiredValidationType;
};

//Check currently needed on ROOT NDT routings
export const weldQualsForAllSelectedTechniqueSheets = (requiredValidations: RequiredValidations[]) => {
  let welderQualificationRequired = false;

  requiredValidations && requiredValidations.forEach((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {
      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.forEach((vdl: string) => {
        console.log(vdl)
        if (vdl === AUTHORIZATION_TABLE_WP_VALIDATION.SELECTED_TECH_SHEET_QUALIFIED) {
          welderQualificationRequired = true
        }
      })
    }
  })

  return welderQualificationRequired;
};


export const weldQualsForAllSelectableTechniqueSheets = (requiredValidations: RequiredValidations[]) => {
  let welderQualificationRequired = false;

  requiredValidations && requiredValidations.forEach((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {
      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.forEach((vdl: string) => {
        console.log(vdl)
        if (vdl === AUTHORIZATION_TABLE_WP_VALIDATION.ALL_SELECTABLE_TECH_SHEET_QUALIFIED) {
          welderQualificationRequired = true
        }
      })
    }
  })

  return welderQualificationRequired;
};

//Check currently needed on routings ROOT UNSAT CORRECTED and ROOT KICK CORRECTED 
export const selectableTechSheetQualifiedRootCorrected = (requiredValidations: RequiredValidations[]) => {
  let welderQualificationRequired = false;

  requiredValidations && requiredValidations.map((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {
      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.map((vdl: string) => {
        console.log(vdl)
        if (vdl === AUTHORIZATION_TABLE_WP_VALIDATION.ROOT_CORRECTED_SELECTABLE_TECH_SHEET_QUALIFIED) {
          welderQualificationRequired = true
        }
      })
    }
  })
  return welderQualificationRequired;
};

//CGOLDM-2114 Weld Qual Check on all selectable Tech Sheets needs exception for PT MT KICK CORRECTED ROUTING for is more welding required OQE
export const exceptionBasedOnOQE = (processType: string, currentRouting: string, oqeCollections: any,) => {
  let checkPassed = true;

  if (oqeCollections && processType === PROCESS_TYPES.P1 && currentRouting === P1_PT_MT_KICK_CORRECTED) { //Only run this check on P1_PT_MT_KICK_CORRECTED
    const weldingRequiredRecord = oqeCollections.filter((oqe: any) => oqe.name === "WELDING_REQUIRED");
    const weldingRequiredValue = weldingRequiredRecord && weldingRequiredRecord[0].value && weldingRequiredRecord[0].value.trim()

    if (weldingRequiredValue === "NO") {
      checkPassed = false;
    }

  }
  return checkPassed;
};

export const verifyWeldProcsUpToDate = (oldWeldProcs: any, newWeldProcs: any) => {

  // if the weld procs list are not of the same length, return false
  if ((oldWeldProcs && newWeldProcs) && (oldWeldProcs.length != newWeldProcs.length)) {
    return false
  }
  else {
    // if they are of the same length, compare the values
    for (let i = 0; i < oldWeldProcs.length; i++) {
      if (oldWeldProcs[i].sql_org_valu.trim() != newWeldProcs[i].sql_org_valu.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_consum.trim() != newWeldProcs[i].wp_consum.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_pos1.trim() != newWeldProcs[i].wp_pos1.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_pos2.trim() != newWeldProcs[i].wp_pos2.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_pos3.trim() != newWeldProcs[i].wp_pos3.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_pos4.trim() != newWeldProcs[i].wp_pos4.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_pos5.trim() != newWeldProcs[i].wp_pos5.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_pos6.trim() != newWeldProcs[i].wp_pos6.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_prev_sel.trim() != newWeldProcs[i].wp_prev_sel.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_proc.trim() != newWeldProcs[i].wp_proc.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_revision.trim() != newWeldProcs[i].wp_revision.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_selected.trim() != newWeldProcs[i].wp_selected.trim()) {
        return false
      }
      else if (oldWeldProcs[i].wp_tech_sht.trim() != newWeldProcs[i].wp_tech_sht.trim()) {
        return false
      }
    }
  }

  return true
}

