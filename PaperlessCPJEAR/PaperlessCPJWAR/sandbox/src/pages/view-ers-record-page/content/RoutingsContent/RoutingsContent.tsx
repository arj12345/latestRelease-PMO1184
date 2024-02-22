import {ContentProps} from "../ContentProps";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../../../../redux/store";
import {selectAttachments, selectCPJSignatures, selectProcessData} from "../../../../redux/selectors";
import getProcessType from "../../../../utils/ers";
import {DEFAULT_ERROR_ALERT_MESSAGE, PROCESS_TYPES} from "../../../../constants/Strings";
import React, {useEffect, useMemo} from "react";
import {getAllCPJSignatures} from "../../../../redux/actions";
import {Grid} from "@mui/material";
import {RoutingAccordions} from "./accordions/RoutingAccordions";
import {CommentsCard} from "./card/CommentsCard";
import {AttachmentMetaData, GatherAllData} from "../../../../model/internal/Miscellaneous";
import {SignatureWithOQESAndFiller} from "../../../../model";
import {AccordionAdapter} from "./accordions/helper/AccordionAdapter";
import {CpjAdapter} from "./accordions/helper/CpjAdapter";
import {AccordionRouting} from "../../../../model/general/AccordionRouting";
import {CardCommentAdapter} from "./card/helper/CardCommentAdapter";
import {AccordionRoutingToCardCommentAdapter} from "./card/helper/AccordionRoutingToCardCommentAdapter";


export function RoutingsContent(props: ContentProps) {

    const {ersDetails, addAlert, isCurrentSequence} = props
    // Routings.signatures
    const {xref, sequence, rev, jointNum, hull, drawing, routings} = ersDetails

    const dispatch: DispatchType = useDispatch();
    const processType = getProcessType(ersDetails)
    const isStructural = processType === PROCESS_TYPES.OTHER
    const gatherAllData: GatherAllData = useSelector((state: RootState) => selectProcessData(state, xref, sequence, processType))?.data || []
    const cpjSignatures: SignatureWithOQESAndFiller[] | null = useSelector((state: RootState) => selectCPJSignatures(state, xref))?.data || []
    const attachments: AttachmentMetaData[] = useSelector((state: RootState) => selectAttachments(state, xref, processType))?.data || []
    const cpjRoutings: AccordionRouting[] = AccordionAdapter({
        routingsSummary: gatherAllData.routingsSummary,
        cpjSignatures: cpjSignatures,
        attachments: attachments,
    })
    const desktopRoutings: AccordionRouting[] = AccordionAdapter(CpjAdapter(ersDetails, routings || []))

    const comments = useMemo(() => {

        return [
            ...CardCommentAdapter(ersDetails.comments),
            ...CardCommentAdapter(gatherAllData.comments),
            ...AccordionRoutingToCardCommentAdapter(cpjRoutings),
            ...AccordionRoutingToCardCommentAdapter(desktopRoutings),
        ]
    }, [ersDetails.comments, gatherAllData.comments, routings, cpjSignatures])

    useEffect(() => {
        (async () => {
            if (!isStructural) {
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
    }, [])

    return <Grid container spacing={3}>
        <Grid xs={12} md={8} item>
            <div style={{gap: '1.5rem', display: 'flex', flexDirection: "column"}}>
                <RoutingAccordions
                    addAlert={addAlert}
                    routings={cpjRoutings}
                    title={`${processType} (${cpjRoutings.length})`}
                />
                {routings && <RoutingAccordions
                    addAlert={addAlert}
                    routings={desktopRoutings}
                    title={`Electronic Desktop (${desktopRoutings.length})`}
                />}
            </div>
        </Grid>
        <Grid xs={12} md={4} item>
            <CommentsCard
                comments={comments}
                isStructural={isStructural}
                ersDetails={ersDetails}
                addAlert={addAlert}
                isCurrentSequence={isCurrentSequence}
                processType={processType}
            />
        </Grid>
    </Grid>
}