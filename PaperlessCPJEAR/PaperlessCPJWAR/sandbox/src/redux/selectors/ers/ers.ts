import {
    ErsDetailsState,
    SequencePolyInstallRequirementsData,
    SequenceErsInfo,
    SequenceLeadInstallRequirementsData,
    ErsDetails,
    SequenceErsDetails, WeldProc
} from "../../../model";
import { RootState } from "../../store";
import {SequenceWeldProcedure, UpdateCpjTestConsumableState} from "../../../model/ers/Ers";
import { SystemTypeAndLeadTradeSearchResult, SystemTypeAndLeadTradeSearchResults } from "../../../model/ers/ErsSearch";
export const selectErsDetails = (state: RootState, xref: string, seq?: string) => {
    const key = seq? `${xref}_${seq}` : `${xref}`;
    return state.ers.ersDetails[key];
};

export const selectCpjAssignments = (state: RootState, xref: string, hull: string, joint: string) => {
    const key = `${xref}_${hull}_${joint}`;
    return state.ers.cpjAssignments[key];
};


export const selectCpjTemperatures = (state: RootState, techSheet: string, thickness2: string) => {
    const key = `${techSheet}_${thickness2}`;
    return state.ers.temperatureRequests[key];
}

export const selectErsInfo = (state: RootState, xref: string, seq?: string) => {
    const key = seq? `${xref}_${seq}` : `${xref}`;
    return state.ers.ersInfo[key];
};

export const selectErsLeadInstallRequirements = (state: RootState, xref: string, seq?: string) => {
    const key = seq? `${xref}_${seq}` : `${xref}`;
    return state.ers.ersLeadInstallRequirements[key];
};

export const selectErsPolyInstallRequirements = (state: RootState, xref: string, seq?: string) => {
    const key = seq? `${xref}_${seq}` : `${xref}`;
    return state.ers.ersPolyInstallRequirements[key];
};

export const selectErsRelatedShielding = (state: RootState, xref: string) => {
    return state.ers.ersRelatedShielding[xref];
};

export const selectConvertShieldingLeadRequest = (state: RootState, xref: string) => {
    return state.ers.convertShieldingLeadRequests[xref];
};

export const selectConvertShieldingPolyRequest = (state: RootState, xref: string) => {
    return state.ers.convertShieldingPolyRequests[xref];
};

export const selectHullAndJointSearchRequest = (state: RootState, hull: string, joint: string) => {
    const key = `${hull}_${joint}`;
    return state.ers.hullAndJointSearchRequests[key];
};

//Old SEGLEG Search Service
// export const selectSystemTypeAndLeadTradeSearchRequest = (state: RootState, systemType: string, leadTrade: string) => {
//     const key = `${systemType}_${leadTrade}`;
//     return state.ers.systemTypeAndLeadTradeSearchRequests[key];
// };

export const selectHullOrJointSearchRequest = (state: RootState, hull: string, joint: string) => {
    const key = `${hull}_${joint}`;
    return state.ers.hullOrJointSearchRequests[key];
};

export const selectHullOrSystemTypeOrLeadTradeSearchRequest = (state: RootState, page: string, rowsPerPage: string, hullSerial: string, systemType: string, leadTrade?: string) => {
   
    const key = leadTrade?`${page}_${rowsPerPage}_${hullSerial}_${systemType}_${leadTrade}` : `${page}_${rowsPerPage}_${hullSerial}_${systemType}`;
    return state.ers.hullOrSystemTypeOrLeadTradeSearchRequests[key];
};

export const selectHullandSystemTypeSearchRequest = (state: RootState, page: string, rowsPerPage: string, hullSerial: string, systemType: string) => {  
    const key =  `${page}_${rowsPerPage}_${hullSerial}_${systemType}`;
    return state.ers.hullOrSystemTypeOrLeadTradeSearchRequests[key];
};

export const selectPostLeadSignOffRequest = (state: RootState, xref: string) => {
    return state.ers.postLeadSignOffRequests[xref];
};

export const selectPostPolySignOffRequest = (state: RootState, xref: string) => {
    return state.ers.postPolySignOffRequests[xref];
};

export const selectPostCpjSignOffRequest = (state: RootState, xref: string) => {
    return state.ers.postCpjSignOffRequests[xref];
};

export const selectGetMyInfoOqeRequest = (state: RootState, xref: string) => {
    return state.ers.getMyInfoOqeRequests[xref];
};

export const selectErsSignOffRequest = (state: RootState, xref: string) => {
    return state.ers.ersSignOffRequests[xref];
};

export const selectAddCommentToErsRequest = (state: RootState, xref: string) => {
    return state.ers.addCommentToErsRequests[xref];
};

export const selectPqsUpdateRequest = (state: RootState, qualId: string) => {
    return state.ers.pqsUpdateRequests[qualId];
};

export const selectPostCpjRoutingRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.ers.postCpjRoutingRequests[key];
};

export const selectPutCpjRoutingRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.ers.putCpjRoutingRequests[key];
};

export const selectPrintCpjCardRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.ers.printCpjCardRequests[key];
};

export const selectUpdateWelderQualRequest = (state: RootState) => {
    return state.ers.updateWelderQualRequest;
};

export const selectPostWeldProcedureRequest = (state: RootState, xref: string) => {
    return state.ers.postWeldProcedureRequests[xref];
};

export const selectPostWeldProcedureActionRequest = (state: RootState, xref: string, action: string) => {
    const key = `${xref}_${action}`;
    return state.ers.postWeldProcedureActionRequests[key];
};

export const selectGetWeldProcedureBySequenceRequest = (state: RootState, xref: string, seq: string) => {
    const key = `${xref}_${seq}`;
    return state.ers.getWeldProcedureBySequenceRequests[key];
};

export const selectGetCpjMicRequest = (state: RootState, mic: string) => {
    return state.ers.getCpjMicRequests[mic];
};

export const selectGetMakeFromNNRequest = (state: RootState, hull: string, dypn: string) => {
    const key = `${hull}_${dypn}`;
    return state.ers.getMakeFromNNRequests[key];
};

export const selectValidateCpjPqsRequest = (state: RootState, badge: string, leadTrade: string, position: boolean) => {
    const key = `${badge}_${leadTrade}${position? "_position" : ""}`;
    return state.ers.validateCpjPqsRequests[key];
};

export const selectUpdateCpjTestConsumable = (state: RootState, techSheet: string, rev: string) => {
    const key = `${techSheet}_${rev}`;
    return state.ers.updateCpjTestConsumableRequests[key];
};

export const selectUpdateCpjTestConsumables = (state: RootState, weldProcs: WeldProc[] ) => {
    const consumableInserts: UpdateCpjTestConsumableState[] = []
    weldProcs.forEach((proc)=> {
        const consumable = selectUpdateCpjTestConsumable(state, proc.wp_tech_sht?.trim(), proc.wp_revision?.trim())
        if(consumable){
            consumableInserts.push(consumable)
        }
    })
    return consumableInserts;
};

export const selectErsDetailsBulk = (state: RootState, ids: string[]) =>{
    const ersList: ErsDetailsState[]= [];
    ids&&state&&ids.forEach(id =>{
        const cache = selectErsDetails(state, id);
        cache&&ersList.push(cache)
    });
    return ersList;
};

export const selectAllSequencesWeldProcedures = (state: RootState, xref: string, currentSequence: string) => {
  const allSequencesWeldProcedures: SequenceWeldProcedure[] = [];
  const currentSequenceInt = parseInt(currentSequence);

  for (let i = 1; i <= currentSequenceInt; ++i) {
      const sequence = i < 10? `0${i}` : i.toString();
      const sequenceWeldProceduresRequest = selectGetWeldProcedureBySequenceRequest(state, xref, sequence);
      const sequenceWeldProcedures: SequenceWeldProcedure = {
          xrefSequence: sequence,
          weldProcedures: sequenceWeldProceduresRequest?.data,
          isLoading: sequenceWeldProceduresRequest?.isFetching
      };
      allSequencesWeldProcedures.push(sequenceWeldProcedures);
  }

  return allSequencesWeldProcedures;
};

export const selectAllSequencesErsDetails = (state: RootState, xref: string, currentSequence: string) => {
    const allSequencesErsDetails: SequenceErsDetails[] = [];
    const currentSequenceInt = parseInt(currentSequence);

    for (let i = 1; i <= currentSequenceInt; ++i) {
        const sequence = i < 10? `0${i}` : i.toString();
        const sequenceErsDetailsRequest = selectErsDetails(state, xref, sequence);
        const sequenceErsDetails: SequenceErsDetails = {
            xrefSequence: sequence,
            ersDetails: sequenceErsDetailsRequest?.data,
            isLoading: sequenceErsDetailsRequest?.isFetching
        };
        allSequencesErsDetails.push(sequenceErsDetails);
    }
    return allSequencesErsDetails;
};

export const selectAllSequencesErsInfo = (state: RootState, xref: string, currentSequence: string) => {
    const allSequencesErsInfo: SequenceErsInfo[] = [];
    const currentSequenceInt = parseInt(currentSequence);

    for (let i = 1; i <= currentSequenceInt; ++i) {
        const sequence = i < 10? `0${i}` : i.toString();
        const sequenceErsInfoRequest = selectErsInfo(state, xref, sequence);
        const sequenceErsInfo: SequenceErsInfo = {
            xrefSequence: sequence,
            info: sequenceErsInfoRequest?.data,
            isLoading: sequenceErsInfoRequest?.isFetching
        };
        allSequencesErsInfo.push(sequenceErsInfo);
    }

    return allSequencesErsInfo;
};

export const selectAllSequencesPolyInstallRequirements = (state: RootState, xref: string, currentSequence: string) => {
    const allSequencesPolyInstallRequirements: SequencePolyInstallRequirementsData[] = [];
    const currentSequenceInt = parseInt(currentSequence);

    for (let i = 1; i <= currentSequenceInt; ++i) {
        const sequence = i < 10? `0${i}` : i.toString();
        const sequencePolyInstallRequirementsRequest = selectErsPolyInstallRequirements(state, xref, sequence);
        const sequencePolyInstallRequirements: SequencePolyInstallRequirementsData = {
            xrefSequence: sequence,
            bayData: sequencePolyInstallRequirementsRequest?.data,
            isLoading: sequencePolyInstallRequirementsRequest?.isFetching
        };
        allSequencesPolyInstallRequirements.push(sequencePolyInstallRequirements);
    }

    return allSequencesPolyInstallRequirements;
};

export const selectAllSequencesLeadInstallRequirements = (state: RootState, xref: string, currentSequence: string) => {
    const allSequencesLeadInstallRequirements: SequenceLeadInstallRequirementsData[] = [];
    const currentSequenceInt = parseInt(currentSequence);

    for (let i = 1; i <= currentSequenceInt; ++i) {
        const sequence = i < 10? `0${i}` : i.toString();
        const sequenceLeadInstallRequirementsRequest = selectErsLeadInstallRequirements(state, xref, sequence);

        const sequencePolyInstallRequirements: SequenceLeadInstallRequirementsData = {
            xrefSequence: sequence,
            bayData: sequenceLeadInstallRequirementsRequest?.data,
            isLoading: sequenceLeadInstallRequirementsRequest?.isFetching
        };
        allSequencesLeadInstallRequirements.push(sequencePolyInstallRequirements);
    }

    return allSequencesLeadInstallRequirements;
};


//PMO-798 - FLEXHOSE load all search XREF pages 
export const getAllXREFsByHullSystemTypeLeadTrade = (state: RootState, numberOfPages: number, hullSerial: string, systemType: string) => {
    const allXREFsByHullSystemType: SystemTypeAndLeadTradeSearchResults[] = [];

    for (let i = 1; i <= numberOfPages; ++i) {
        const xrefsList = selectHullandSystemTypeSearchRequest(state, i.toString(), "100", hullSerial, systemType);

        // export const selectHullOrSystemTypeOrLeadTradeSearchRequest = (state: RootState, hullSerial: string, systemType: string, leadTrade?: string) => {
        // let isLoadingFlag = true;
        // if(i.toString() === xrefsList?.data?.totalPages && xrefsList?.data?.totalPages.toString()  !== ""){
        //     isLoadingFlag = false;
        // }
        const oneRecordSet: SystemTypeAndLeadTradeSearchResults = {
            totalResults: xrefsList?.data?.totalResults.toString() || "",
            totalPages: xrefsList?.data?.totalPages.toString() || "",
            xrefDataList: xrefsList?.data?.xrefDataList || [],
            isLoading: xrefsList?.isFetching
        };
        allXREFsByHullSystemType.push(oneRecordSet);
    }
    return allXREFsByHullSystemType;
};

//PMO-798 - FLEXHOSE load all search XREF pages 
export const getAllXREFsByHullSystemTypeLeadTradeForSearch = (state: RootState, numberOfPages: number, hullSerial: string, systemType: string, leadTrade? : string) => {
    const allXREFsByHullSystemType: SystemTypeAndLeadTradeSearchResults[] = [];

    for (let i = 1; i <= numberOfPages; ++i) {
        const xrefsList = selectHullOrSystemTypeOrLeadTradeSearchRequest(state, i.toString(), "100", hullSerial, systemType, leadTrade);

        // export const selectHullOrSystemTypeOrLeadTradeSearchRequest = (state: RootState, hullSerial: string, systemType: string, leadTrade?: string) => {
        // let isLoadingFlag = true;
        // if(i.toString() === xrefsList?.data?.totalPages && xrefsList?.data?.totalPages.toString()  !== ""){
        //     isLoadingFlag = false;
        // }
        // const oneRecordSet: SystemTypeAndLeadTradeSearchResult = 
        //     xrefsList?.data?.xrefDataList || []

        const oneRecordSet: SystemTypeAndLeadTradeSearchResults = {
            totalResults: xrefsList?.data?.totalResults.toString() || "",
            totalPages: xrefsList?.data?.totalPages.toString() || "",
            xrefDataList: xrefsList?.data?.xrefDataList || [],
            isLoading: xrefsList?.isFetching
        };

        allXREFsByHullSystemType.push(oneRecordSet);
    }
    return allXREFsByHullSystemType;
};
