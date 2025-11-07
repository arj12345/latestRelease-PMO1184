import {ContentProps} from "../ContentProps";
import {useSelector} from "react-redux";
import {RootState} from "../../../../redux/store";
import {
    selectAttachments,
    selectCPJSignatures, selectERSOverallSeqData,
    selectProcessData,
    selectStopLightStatus
} from "../../../../redux/selectors";
import getProcessType, {filterComments} from "../../../../utils/ers";
import {PROCESS_TYPES} from "../../../../constants/Strings";
import React, {useContext, useMemo} from "react";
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
import {AppContext} from "../../../../utils/LayoutWrapper";



export function RoutingsContent(props: ContentProps) {
    const {handleAddAlert} = useContext(AppContext)
    const {ersDetails, isCurrentSequence, selectedSequence = '', isSequenceLoading} = props
    // Routings.signatures
    const {xref, sequence, routings} = ersDetails

    const processType = getProcessType(ersDetails)
    const isStructural = processType === PROCESS_TYPES.OTHER
    const gatherAllData: GatherAllData = useSelector((state: RootState) => selectProcessData(state, xref, selectedSequence, processType))?.data || []
    const cpjSignatures: SignatureWithOQESAndFiller[] | null = useSelector((state: RootState) => selectCPJSignatures(state, xref))?.data || []
    const attachments: AttachmentMetaData[] = useSelector((state: RootState) => selectAttachments(state, xref, processType))?.data || []
    const selectedSequenceSignatures = cpjSignatures.filter((sig) => sig?.signature?.xrefSeq === selectedSequence)
    const overallSeqData = useSelector((state: RootState) => selectERSOverallSeqData(state, xref || ''))?.data;
    const cpjRoutings: AccordionRouting[] = AccordionAdapter({
        routingsSummary: gatherAllData.routingsSummary,
        cpjSignatures: selectedSequenceSignatures,
        attachments: attachments,
        nextJob: ersDetails.nextJob
    })

    const desktopRoutings: AccordionRouting[] = AccordionAdapter({
        ...CpjAdapter(ersDetails, routings || []),
        nextJob: ersDetails.nextJob
    })

    const comments = useMemo(() => {

        const filteredComments = filterComments(ersDetails, overallSeqData || [])

        return [
            ...CardCommentAdapter(filteredComments),
            ...CardCommentAdapter(gatherAllData.comments),
            ...AccordionRoutingToCardCommentAdapter(cpjRoutings),
            ...AccordionRoutingToCardCommentAdapter(desktopRoutings),
        ]
    }, [ersDetails.comments, gatherAllData.comments, routings, cpjSignatures, overallSeqData])

    return <Grid container spacing={3}>
        <Grid xs={12} lg={8} item>
            <div style={{gap: '1.5rem', display: 'flex', flexDirection: "column"}}>
                {!isStructural ? <RoutingAccordions
                    routings={cpjRoutings}
                    title={`${processType} (${cpjRoutings.length})`}
                    ersDetails={ersDetails}
                    loading={isSequenceLoading}
                /> : <></>}
                <RoutingAccordions
                    routings={desktopRoutings}
                    title={`Electronic Desktop (${desktopRoutings.length})`}
                    ersDetails={ersDetails}
                    loading={isStructural && isSequenceLoading}
                />
            </div>
        </Grid>
        <Grid xs={12} lg={4} item>
            <CommentsCard
                comments={comments}
                isStructural={isStructural}
                ersDetails={ersDetails}
                isCurrentSequence={isCurrentSequence}
                processType={processType}
            />
        </Grid>
    </Grid>
}