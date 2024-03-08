import React from "react";
import { P1, P2, POLY, LEADL3, LEADP1, LEADF1, LEADF4, LEADB4, LEADC4, LEADL6 } from "../../Constants";
import Information from "./Information";
import InformationCPJ from "./InformationCPJ";
import InformationPoly from "./InformationPoly";
import InformationLead from "./InformationLead";

//  Manager to decide what Information Content Card to switch to depending on the process type.
//  Currently we have CPJ for P2, POLY, and Structural as default card.  Future ones can be added 
//  depending on how different the UI needs to be.  e.g.  LEAD, P1, P3, MECH, NAVS etc...
const InformationContentManager = ({
    processType,
    Info,
    InfoExtra,
    bayDesignReqs,
    stopLightStatus
}) => {

    switch (processType) {
        // case P1: 
        case P1: 
        case P2: return <InformationCPJ InfoExtra={InfoExtra} />
        case POLY: return <InformationPoly InfoExtra={InfoExtra} bayDesignReq={bayDesignReqs} stopLightStatus={stopLightStatus} />
        case LEADP1:
        case LEADF1:
        case LEADL3:
        case LEADF4:
        case LEADB4:
        case LEADC4:
        case LEADL6:
            return <InformationLead InfoExtra={InfoExtra} bayDesignReq={bayDesignReqs} />
        default:
            return <Information Info={Info} />  //Structural will be the default card
    }
};

export default InformationContentManager;
