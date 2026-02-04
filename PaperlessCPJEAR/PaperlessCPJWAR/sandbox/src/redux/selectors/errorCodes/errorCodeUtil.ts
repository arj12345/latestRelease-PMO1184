import { AlertDialogProps } from "@d604/origin-ui";
import { ErrorCode, Log } from "../../../model";
import { insertLog } from "../../actions";
import { DispatchType } from "../../store";

export function processErrorByCodeAndLog(dispatch: DispatchType, alertDialogProps: AlertDialogProps, allErrorCodes: ErrorCode[], code: string, logEntry: Log) {

    const errorCode = getErrorByCode(allErrorCodes, code)

    alertDialogProps.title = `Error Code ${code}`;
    alertDialogProps.message = errorCode?.description;

    if (errorCode?.priority === "LOG") {
        logEntry.errorCode = errorCode?.code
        logEntry.description = errorCode?.description
        logEntry.priority = errorCode?.priority
        logEntry.type = errorCode?.type

        handleInsertLog(dispatch, errorCode, logEntry)
    }
}

export const getErrorByCode = (allErrorCodes: ErrorCode[], code: string) => {

    return allErrorCodes?.filter((rec: ErrorCode) => rec?.code === code)[0];
}

export const getErrorCodeDescription = (allErrorCodes: ErrorCode[], code: string) => {

    const errorCode = allErrorCodes?.filter((rec: ErrorCode) => rec?.code === code)[0];

    return errorCode ? errorCode?.description : "Error code was not found."
}

const handleInsertLog = (dispatch: DispatchType, errorCode: ErrorCode, logEntry: Log) => {
    dispatch(insertLog(
        {
            cancelTokenSource: null,
            onSuccess: () => {
                console.log(`Log inserted successfully for error code: ${errorCode}`);
            },
            onError: () => {
                console.error(`Failed to insert log for error code ${errorCode}:`);
            }
        },
        logEntry
    )).catch((Error) => {
        //Catch unknown errors.  e.g.  400 response due to too many chars in Desription that goes over the char limits of DB.  value too large for column.
    });
};