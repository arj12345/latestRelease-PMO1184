import axios from "axios";
import { P2_FIT } from "../../../../constants/Strings";
import { ErsDetails, RoutingTypeOqe, User } from "../../../../model";
import { ErrorType } from "../SignRoutingStepDrawer";
import { RequiredValidations, RequiredValidationsState } from "../../../../model/internal/Miscellaneous";
import { validateWelderQuals, welderQualValidationRequired } from "./WeldProcedureChecks";
import { DispatchType } from "../../../../redux/store";
import { WeldProcedureSigningProps } from "./WeldProcedureProps";
import { WelderQualInput, WelderQualParameters } from "../../../../model/ers/Ers";
import { CornerStoneProps } from "./CornerstoneProps";
import { GET_CORNERSTONE_EXPIRED } from "../../../../constants/Urls";


export const validateP2 = (ersDetails: ErsDetails, currentRouting: string, signatureType: string,
    oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>,
    requiredValidations: RequiredValidations[], signatureNonStructuralForm: RoutingTypeOqe[],
    dispatch: DispatchType, userInfo: User) => {

    let anyErrors = false;

    console.log(requiredValidations);
    if (welderQualValidationRequired(requiredValidations)) {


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
                welderbadge: "136911",
                weldtechniquesheet: "TEST",
                weldrevision: "A",
                ship: "792",
                joint: "JHPDFTEST"
            };

            const t2: WelderQualParameters = {
                weldqualinputlist: [t1],
            };

            const weldProcedureProps: WeldProcedureSigningProps = {
                welderQualParameters: t2,
                dispatch: dispatch,
            };

            validateWelderQuals(weldProcedureProps);
    }




    if (currentRouting === P2_FIT) {
        fitDrawingRevCheck(ersDetails, signatureType, oqe, setErrors) && (anyErrors = true)
    }

    return anyErrors;

}

const fitDrawingRevCheck = (ersDetails: ErsDetails, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    let errors = false;
    if (signatureType === 'Sign' && oqe.oqe === 'DRAWING_REV') {
        if (ersDetails.rev.trim().toUpperCase() !== oqe.value.toUpperCase()) {
            errors = true;
            setErrors((prev) => ({ ...prev, [oqe.oqe]: 'Drawing Rev must match' }));
        }
    }

    return errors;
};

const weiCheck = (ersDetails: ErsDetails, signatureType: string, oqe: RoutingTypeOqe, setErrors: React.Dispatch<React.SetStateAction<ErrorType>>) => {
    let errors = false;
    if (signatureType === 'Sign' && oqe.oqe === 'WEI_NUMBER') {
        if (ersDetails?.rev?.trim().toUpperCase() !== oqe?.value?.toUpperCase()) {
            errors = true;
            setErrors((prev) => ({ ...prev, [oqe.oqe]: 'WII must match' }));
        }
    }

    return errors;
};
