import { RootState } from "../../store"

export const selectAttachments = (state: RootState, xref: string, processType: string) => {
    const key = `${xref}_${processType}`;
    return state.miscellaneousReducer.attachments[key];
};

export const selectAttachmentBlobs = (state: RootState, xref: string) => {
    return state.miscellaneousReducer.attachmentBlobs[xref];
};

export const selectInsertAttachmentRequest = (state: RootState, xref: string, processType: string) => {
    const key = `${xref}_${processType}`;
    return state.miscellaneousReducer.insertAttachmentRequests[key];
};

export const selectKickAttachmentRequest = (state: RootState, attachmentId: number) => {
    return state.miscellaneousReducer.kickAttachmentRequests[attachmentId.toString()];
};

export const selectDeleteAttachmentRequest = (state: RootState, attachmentId: number) => {
    return state.miscellaneousReducer.deleteAttachmentRequests[attachmentId.toString()];
};

export const selectERSOverallData = (state: RootState, xref: string) => {
    return state.miscellaneousReducer.ersOverallData[xref];
};

export const selectERSOverallSeqData = (state: RootState, xref: string) => {
    return state.miscellaneousReducer.ersOverallSeqData[xref];
};

export const selectUpdateAdminAuditorial = (state: RootState, userId: string) => {
    return state.miscellaneousReducer.updateAdminAuditorial[userId];
};

export const selectDeletePPPLSRecord = (state: RootState, xref: string, seq: string, processType: string) => {
    const key = `${xref}_${seq}_${processType}`;
    return state.miscellaneousReducer.deletePPPLSRecords[key];
};

export const selectIsERSUpToDate = (state: RootState, xref: string) => {
    return state.miscellaneousReducer.isERSUpToDate[xref];
};

export const selectSummaryThicknessData = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.miscellaneousReducer.summaryThicknessData[key];
};

export const selectThicknessSummarysData = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.miscellaneousReducer.thicknessSummarysData[key];
};

export const selectStopLightStatus = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.miscellaneousReducer.stopLightStatus[key];
};

export const selectStopLightStatuses = (state: RootState, xref: string) => {
    return state.miscellaneousReducer.stopLightStatuses[xref];
};

export const selectRequiredValidations = (state: RootState, processType: string, routing: string) => {
    const key = `${processType}_${routing}`;
    return state.miscellaneousReducer.requiredValidations[key];
};

export const selectOverrides = (state: RootState, xref:string, seq: string, processType: string) => {
    const key = `${xref}_${seq}_${processType}`;
    return state.miscellaneousReducer.overrides[key];
};

export const selectInsertOverride = (state: RootState, xref:string) => {
    return state.miscellaneousReducer.insertOverrides[xref];
};

export const selectDisableOverride = (state: RootState, xref:string) => {
    return state.miscellaneousReducer.disableOverrides[xref];
};

export const selectNumberOfLeadLayers = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.miscellaneousReducer.numberOfLeadLayers[key];
};

export const selectPolyFirstLayerType = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.miscellaneousReducer.polyFirstLayerType[key];
};

export const selectLeadThickness = (state: RootState, xref: string, seq: string, processType: string) => {
    const key = `${xref}_${seq}_${processType}`;
    return state.miscellaneousReducer.leadThickness[key];
};

export const selectProcessData = (state: RootState, xref: string, seq: string, processType: string) => {
    const key = `${xref}_${seq}_${processType}`;
    return state.miscellaneousReducer.processData[key];
};

export const selectCurrentLayer = (state: RootState, xref: string, seq: string, processType: string, currentRouting: string) => {
    const key = `${xref}_${seq}_${processType}_${currentRouting}`;
    return state.miscellaneousReducer.currentLayer[key];
};

export const selectPostedKafkaEvent = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.miscellaneousReducer.postKafkaEventRequest[key];
};

export const selectKafkaCodeForEvent = (state: RootState, action: string, processType: string) => {
    const key = `${action}_${processType}`;
    return state.miscellaneousReducer.kafkaCodeForEvent[key];
};

export const selectAddCommentToErsCpj = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.miscellaneousReducer.addCommentToErsCpj[key];
};

export const selectInitializeJointRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.miscellaneousReducer.initializeJointRequests[key];
};

export const selectInitializePropertiesRequest = (state: RootState) => {
    return state.miscellaneousReducer.initializePropertiesRequest;
};

export const selectCutChitRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.miscellaneousReducer.cutChitRequests[key];
};

export const selectCheckWelderCountRequest = (state: RootState, xref: string, seq: string, welderCount: string, currentLayer: string) => {
    const key = `${xref}_${seq}_${welderCount}_${currentLayer}`;
    return state.miscellaneousReducer.checkWelderCountRequests[key];
};

export const selectFinalLayerOqeRequest = (state: RootState, xref: string, seq: string, currentLayer: string) => {
    const key = `${xref}_${seq}_${currentLayer}`;
    return state.miscellaneousReducer.finalLayerOqeRequests[key];
};

export const selectGetOqeForProcessTypeRequest = (state: RootState, processType: string) => {
    return state.miscellaneousReducer.getOqeForProcessTypeRequests[processType];
};

//PMO-FLEXHOSE - 798
export const selectXREFsSignDataRequest = (state: RootState, processType: string, hull: string) => {
    const key = `${processType}_${hull}`;

    return state.miscellaneousReducer.getXREFsSignDataRequests[key];
};

//PMO-1184 Drop 3
export const selectBiMetallicValidationRequest = (state: RootState, techSheet: string, thickestDim: string, preHeat: string, jiMaterial: string, jointType: string) => {
    const key = `${techSheet}_${thickestDim}_${preHeat}_${jiMaterial}_${jointType}`;

    return state.miscellaneousReducer.biMetallicValidationRequests[key];
};
