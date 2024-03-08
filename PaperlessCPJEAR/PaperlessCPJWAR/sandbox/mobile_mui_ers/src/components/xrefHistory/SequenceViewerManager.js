import React from "react";
import {P1,  P2, POLY, LEADL3 } from "../../Constants";
import CPJSequenceCard from "./CPJSequenceCard";
import POLYSequenceCard from "./POLYSequenceCard";
import LEADSequenceCard from "./LEADSequenceCard";
import { allLEADTypes } from "../helpers/processTypeCheck";

//  Manager to decide what Sequence Content Card to switch to depending on the process type.
//  Currently we have CPJ for P2, POLY, and Structural as default card.  Future ones can be added 
//  depending on how different the UI needs to be.  e.g.  LEAD, P1, P3, MECH, NAVS etc...
const SequenceViewerManager = ({
    xrefSequenceDisplay,
    allJSONData,
    signaturesBySeq,
    routingsSummaryBySeq,
    extraDetailsInformation,
    bayDesignDataBySeq,
    thicknessSummaryDataBySeq,
    stopLightStatusBySeq,
    weldProcedures,
    showOQEs
}) => {

    const processType = allJSONData ? allJSONData.processType : null;

    if (allLEADTypes(processType)) {
        return <LEADSequenceCard
            xrefSequenceDisplay={xrefSequenceDisplay}
            allJSONData={allJSONData}
            signaturesBySeq={signaturesBySeq}
            routingsSummaryBySeq={routingsSummaryBySeq}
            extraDetailsInformation={extraDetailsInformation}
            bayDesignDataBySeq={bayDesignDataBySeq}
            thicknessSummaryDataBySeq={thicknessSummaryDataBySeq}
            stopLightStatusBySeq={stopLightStatusBySeq}
            showOQEs={showOQEs}
        />
    }

    switch (processType) {
        case P1:
        case P2: return <CPJSequenceCard
            xrefSequenceDisplay={xrefSequenceDisplay}
            allJSONData={allJSONData}
            signaturesBySeq={signaturesBySeq}
            routingsSummaryBySeq={routingsSummaryBySeq}
            extraDetailsInformation={extraDetailsInformation}
            weldProcedures={weldProcedures}
            showOQEs={showOQEs}
        />
        case POLY: return <POLYSequenceCard
            xrefSequenceDisplay={xrefSequenceDisplay}
            allJSONData={allJSONData}
            signaturesBySeq={signaturesBySeq}
            routingsSummaryBySeq={routingsSummaryBySeq}
            extraDetailsInformation={extraDetailsInformation}
            bayDesignDataBySeq={bayDesignDataBySeq}
            thicknessSummaryDataBySeq={thicknessSummaryDataBySeq}
            stopLightStatusBySeq={stopLightStatusBySeq}
            showOQEs={showOQEs}
        />
        default:
            return null  //Structural will be the default card
    }
};

export default SequenceViewerManager;
