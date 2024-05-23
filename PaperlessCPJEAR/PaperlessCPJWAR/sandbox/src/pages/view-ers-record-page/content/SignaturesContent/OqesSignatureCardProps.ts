import { RoutingSignature, SignaturesOQES } from "../../../../model"

export interface OqesSignatureCardProps {
    signature: RoutingSignature
    oqesCollection: SignaturesOQES[]
    processType: string
}