
//CGOLDM-2017 - configurable weld procedure checks.  Turn on/off by setting below values in validation fields rules of Authorization table.
//This should map to Mobile ERS Authorization table within the Validion Checks Field.
//Make sure that the below constants values match with the routing validation rules and CPJ signs will run through respective checks.

//e.g. 
//{
//    "validations": ["CORNERSTONE",  "WELDER_QUALIFIED"]
//   }

import axios from "axios";
import { P1_PT_MT_KICK_CORRECTED, PROCESS_TYPES } from "../../../../constants/Strings";
import { RequiredValidations, RequiredValidationsState } from "../../../../model/internal/Miscellaneous";
import { getCornerStoneExpired, updateCpjWeldQual } from "../../../../redux/actions";
import { WeldProcedureProps, WeldProcedureSigningProps } from "./WeldProcedureProps";
import { GET_CORNERSTONE_EXPIRED } from "../../../../constants/Urls";
import { WelderQualInput, WelderQualParameters } from "../../../../model/ers/Ers";
import { ErrorType } from "../SignRoutingStepDrawer";
import { RoutingTypeOqe, User } from "../../../../model";
import { DispatchType } from "../../../../redux/store";

export const WELDER_QUALIFIED = 'WELDER_QUALIFIED';   //TACK and WELD ROOT
export const REFIT_SELECTED_TECH_SHEET_QUALIFIED = 'REFIT_TECH_SHEET_QUALIFIED';  //REFIT
export const SELECTED_TECH_SHEET_QUALIFIED = 'SELECTED_TECH_SHEET_QUALIFIED';  //ROOT NDT
export const ROOT_CORRECTED_SELECTABLE_TECH_SHEET_QUALIFIED = 'ROOT_CORRECTED_TECH_SHEET_QUALIFIED';  //ROOT UNSAT CORRECTED and ROOT KICK CORRECTED
export const ALL_SELECTABLE_TECH_SHEET_QUALIFIED = "ALL_SELECTABLE_TECH_SHEET_QUALIFIED" //Generic Configuration for when all selectable technique sheets need to be validated

export const welderQualValidationRequired = (requiredValidations: RequiredValidations[]) => {

  let welderQualificationRequired = false;

  requiredValidations && requiredValidations.map((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {

      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.map((vdl: string) => {
        console.log(vdl)
        if (vdl === WELDER_QUALIFIED) {
          welderQualificationRequired = true
        }
      })
    }
  })

  return welderQualificationRequired;
};

export const validateWelderQuals = async (dispatch: DispatchType, userInfo: User, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>, signatureNonStructuralForm: RoutingTypeOqe[]) => {

  // const { welderQualParameters, dispatch } = props;


              // export interface WelderQualInput {
            //     welderbadge: string,
            //     weldtechniquesheet: string,
            //     weldrevision: string,
            //     ship: string,
            //     joint: string
            //   }

            //   export interface WelderQualParameters {
            //     weldqualinputlist: WelderQualInput[]
            //   }

            const t1: WelderQualInput = {
              welderbadge: userInfo.badge,
              weldtechniquesheet: "TEST",
              weldrevision: "A",
              ship: "792",
              joint: "JHPDFTEST"
          };

          const t2: WelderQualParameters = {
              weldqualinputlist: [t1],
          };

          // const weldProcedureProps: WeldProcedureSigningProps = {
          //     welderQualParameters: t2,
          //     dispatch: dispatch,
          // };


  let warningMessage = "test";

  try {

    const test = await dispatch(updateCpjWeldQual({cancelTokenSource: null}, t2))

  }
  catch{

  }

  Promise.resolve()
}


//Check currently needed on routings REFIT
export const selectedTechSheetQualifiedRefit = (requiredValidations: RequiredValidations[]) => {

  let welderQualificationRequired = false;

  requiredValidations && requiredValidations.map((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {

      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.map((vdl: string) => {
        console.log(vdl)
        if (vdl === REFIT_SELECTED_TECH_SHEET_QUALIFIED) {
          welderQualificationRequired = true
        }
      })
    }
  })

  return welderQualificationRequired;
};


//Check currently needed on ROOT NDT routings
export const weldQualsForAllSelectedTechniqueSheets = (requiredValidations: RequiredValidations[]) => {
  let welderQualificationRequired = false;

  requiredValidations && requiredValidations.map((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {
      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.map((vdl: string) => {
        console.log(vdl)
        if (vdl === SELECTED_TECH_SHEET_QUALIFIED) {
          welderQualificationRequired = true
        }
      })
    }
  })

  return welderQualificationRequired;
};


export const weldQualsForAllSelectableTechniqueSheets = (requiredValidations: RequiredValidations[]) => {
  let welderQualificationRequired = false;

  requiredValidations && requiredValidations.map((rv: RequiredValidations) => {

    if (rv.id.signType === "S" && rv.id.signDetails === "Regular") {
      const validationsList = JSON.parse(rv.validationChecks).validations

      validationsList && validationsList.map((vdl: string) => {
        console.log(vdl)
        if (vdl === ALL_SELECTABLE_TECH_SHEET_QUALIFIED) {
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
        if (vdl === ROOT_CORRECTED_SELECTABLE_TECH_SHEET_QUALIFIED) {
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

