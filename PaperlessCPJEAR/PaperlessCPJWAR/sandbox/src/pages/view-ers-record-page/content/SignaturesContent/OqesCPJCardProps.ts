import { RoutingSignature, SignaturesOQES } from "../../../../model"

export interface OqesCPJCardProps {
    signature: RoutingSignature
    oqesCollection: SignaturesOQES[]
    processType: string
}