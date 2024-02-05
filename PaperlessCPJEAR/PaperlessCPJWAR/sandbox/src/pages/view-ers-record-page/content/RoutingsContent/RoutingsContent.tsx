import {AlertDialogProps, UnderConstructionPage} from "@d604/origin-ui";
import {ContentProps} from "../ContentProps";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../../../../redux/store";
import {selectCPJSignatures, selectERSOverallData} from "../../../../redux/selectors";
import getProcessType from "../../../../utils/ers";
import {
    DEFAULT_ERROR_ALERT_MESSAGE,
    PROCESS_TYPES,
    SEARCH_ERROR_ALERT_MESSAGE,
    SEARCH_ERROR_ALERT_TITLE
} from "../../../../constants/Strings";
import React, {useEffect} from "react";
import {loadAllErsRelatedData, updateRecentErslist} from "../../../../redux/actions/super-thunks";
import {ROUTES} from "../../../../constants/Urls";
import {getAllCPJSignatures, setAlertDialogProps} from "../../../../redux/actions";
import {Grid} from "@mui/material";
import {ErsRoutingsCard} from "./card/ErsRoutingsCard";
import {EdtRoutingsCard} from "./card/EdtRoutingsCard";
import {CommentsCard} from "./card/CommentsCard";

export function RoutingsContent(props: ContentProps) {

    const {ersDetails, addAlert} = props

    const {xref, sequence, rev, jointNum, hull, drawing} = ersDetails

    const dispatch: DispatchType = useDispatch();

    const overallData = useSelector((state: RootState) => selectERSOverallData(state, xref))?.data
    const cpjSignatures = useSelector((state: RootState) => selectCPJSignatures(state, xref))?.data

    const processType = getProcessType(ersDetails)

    const isStructual = processType === PROCESS_TYPES.OTHER

    const currentRouting = (() => {
        if(!isStructual){
            if (overallData?.data?.length) {
                return overallData.data[0].currentRouting
            }
        }
        return ersDetails.nextJob
    })()

    useEffect(()=>{
        (async()=> {
            if(!isStructual) {
                try {
                    await dispatch(getAllCPJSignatures({cancelTokenSource: null}, xref.toUpperCase(), sequence));
                } catch (error) {
                    const title = "Signatures failed to load!"
                    addAlert({key: title, severity: "error", title: title, message: DEFAULT_ERROR_ALERT_MESSAGE})
                }
            }
        })()
    },[])

    return <Grid container spacing={3} height={"37.5rem"}>
        <Grid direction={'column'} xs={12} md={8} container item spacing={3}>
            <Grid item flex={1}>
                <ErsRoutingsCard/>
            </Grid>
            <Grid item flex={1}>
                <EdtRoutingsCard/>
            </Grid>
        </Grid>
        <Grid xs={12} md={4} item>
            <CommentsCard/>
        </Grid>
    </Grid>
}