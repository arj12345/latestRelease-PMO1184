import {ContentProps} from "../ContentProps";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../../../../redux/store";
import {selectCPJSignatures, selectERSOverallData} from "../../../../redux/selectors";
import getProcessType from "../../../../utils/ers";
import {DEFAULT_ERROR_ALERT_MESSAGE, PROCESS_TYPES} from "../../../../constants/Strings";
import React, {useEffect} from "react";
import {getAllCPJSignatures} from "../../../../redux/actions";
import {Grid} from "@mui/material";
import {RoutingsAccordion} from "./accordion/RoutingsAccordion";
import {CommentsCard} from "./card/CommentsCard";

export function RoutingsContent(props: ContentProps) {

    const {ersDetails, addAlert} = props
    // Routings.signatures
    const {xref, sequence, rev, jointNum, hull, drawing, routings} = ersDetails

    const dispatch: DispatchType = useDispatch();

    const overallData = useSelector((state: RootState) => selectERSOverallData(state, xref))?.data
    const cpjSignatures = useSelector((state: RootState) => selectCPJSignatures(state, xref))?.data

    const processType = getProcessType(ersDetails)

    const isStructural = processType === PROCESS_TYPES.OTHER

    const currentRouting = (() => {
        if(!isStructual){
            if (overallData?.length) {
                return overallData[0].currentRouting
            }
        }
        return ersDetails.nextJob
    })()

    useEffect(()=>{
        (async()=> {
            if(!isStructural) {
                try {
                    // ERS
                    await dispatch(getAllCPJSignatures({cancelTokenSource: null}, xref.toUpperCase(), sequence));
                } catch (error) {
                    const title = "Signatures failed to load!"
                    addAlert({key: title, severity: "error", title: title, message: DEFAULT_ERROR_ALERT_MESSAGE})
                }
            }
            // If it is structural or EDT routing, you already get the data from ErsDetails
        })()
    },[])

    return <Grid container spacing={3}>
        <Grid direction={'column'} xs={12} md={8} container item spacing={3}>
            <Grid item flex={1}>
                <RoutingsAccordion/>
            </Grid>
            <Grid item flex={1}>
                <RoutingsAccordion/>
            </Grid>
        </Grid>
        <Grid xs={12} md={4} item>
            <CommentsCard/>
        </Grid>
    </Grid>
}