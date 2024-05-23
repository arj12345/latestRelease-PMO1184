import { RoutingSignature, SignaturesOQES } from "../../../../model"

export interface OqesSignatureCardProps {
    signature: RoutingSignature
    oqesCollection: SignaturesOQES[]
    // onExpand: (id: number, expanded: boolean) => void
    // isExpanded: boolean
}