import {Override} from "../../../model/internal/Miscellaneous";

export interface OverrideCardProps {
    item: Override
    index: number
    onDisableOverride: (item: Override) => void
    processType: string
}