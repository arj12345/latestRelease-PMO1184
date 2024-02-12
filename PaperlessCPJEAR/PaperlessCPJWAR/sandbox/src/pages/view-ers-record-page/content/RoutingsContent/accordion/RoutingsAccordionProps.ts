import {Routing, RoutingSignature, RoutingsSummary, SignatureWithOQESAndFiller} from "../../../../../model";

export interface RoutingsAccordionProps {
    routings?: RoutingsSummary[]
    cpjSignatures: SignatureWithOQESAndFiller[]
}