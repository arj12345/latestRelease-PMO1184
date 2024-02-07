import { ReduxCache } from "../../redux/common"

export interface Pmi {
    pmiId: string,
    pmiType: string,
    pmiLocation: string,
    pmiContents: string,
    associatedDes: De[],
    labelDes: De[],
    associatedJoints: Joint[],
    labelJoints: Joint[]
}

export interface OwningModel {
    owningModelId: string,
    owningModelRev: string,
    disclosureLoa: Target,
    modelViews: ModelView[]
}

export interface ModelView {
    viewName: string,
    owningModelId: string,
    owningModelRev: string,
    targets: Target[],
    pmis: Pmi[],
}

export interface De {
    deId: string,
    deRev: string,
    dypn: string,
    csoiPath: string,
    loa: Loa
}

export interface Joint {
    jointId: string,
    jointRev: string,
    combinedJointId: string,
    inferred: boolean,
    loa: Loa
}

export interface Loa {
    loaId: string,
    loaRev: string
}

export interface View {
    viewName: string,
    owningModelId: string,
    owningModelRev: string,
    image: string
}

export interface ViewKey {
    viewName: string,
    owningModelId: string,
    owningModelRev: string
}

export interface Target {
    targetId: string,
    targetRev: string,
    targetUid: string,
    worksetId: string,
    worksetRev: string,
    worksetUid: string,
    owningModels: OwningModel[]
}

export interface PmiViewsState extends Omit<ReduxCache, 'data'> {
    data: ModelView[] | null
}

export interface PmiViewImageState extends Omit<ReduxCache, 'data'> {
    data: View | null
}