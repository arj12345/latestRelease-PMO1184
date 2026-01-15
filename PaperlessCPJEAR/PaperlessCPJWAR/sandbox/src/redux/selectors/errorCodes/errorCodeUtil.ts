import { AlertDialogProps } from "@d604/origin-ui";
import { ErrorCode } from "../../../model";
import { addCommentToErsCpj } from "../../actions";
import { DispatchType } from "../../store";
import { useDispatch } from "react-redux";


// export const setErrorByCode = (alertDialogProps: AlertDialogProps, allErrorCodes: ErrorCode[], code: string) => {
export function setErrorByCode(dispatch: DispatchType, alertDialogProps: AlertDialogProps, allErrorCodes: ErrorCode[], code: string){

    const errorCode = getErrorByCode(allErrorCodes, code)

    alertDialogProps.title = `Error Code ${code}`;
    alertDialogProps.message = errorCode?.description;

    addErrorCodeToTable(dispatch)
}

export const getErrorByCode = (allErrorCodes: ErrorCode[], code: string) => {

    return allErrorCodes?.filter((rec: ErrorCode) => rec?.code === code)[0];
}

export const getErrorCodeDescription = (allErrorCodes: ErrorCode[], code: string) => {

    const errorCode = allErrorCodes?.filter((rec: ErrorCode) => rec?.code === code)[0];

    return errorCode ? errorCode?.description : "Error code was not found."
}

function addErrorCodeToTable(dispatch: DispatchType){

     dispatch(addCommentToErsCpj({ cancelTokenSource: null, forceRefresh: true },
        {
            id: {
                xrefId: "TESTNLA",
                xrefSeq: "000",
            },
            badge:  "136911",
            comments: "TEST INSERT SERVICE",
            department: "604",
            username: "NLA",
        })).then()
        // then(await dispatch(gatherAllProcessData({ cancelTokenSource: null, forceRefresh: true },
        //     xref,
        //     sequence,
        //     processType)));
}
