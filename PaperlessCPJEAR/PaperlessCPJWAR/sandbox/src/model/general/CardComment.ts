export interface CardComment {
    createdTime: string
    processCode?: string,
    deficiencyCode?: string,
    processDescription?: string,
    deficiencyDescription?: string,
    seq: string
    comment: string
    badge: string
    dept?: string
    routingType?: string
}