import {Override} from "../model/internal/Miscellaneous";

export const checkForEditorialOverride = (badge: string, routingType: string, overrides: Override[]) => {
    return overrides.some(override=> (override.active === "Y" && override.id.badge === badge && override.id.routingType === routingType && override.id.validationType === "EDITORIAL"))
}

export const checkForCornerstoneOverride = (badge: string, routingType: string, overrides: Override[]) => {
    return overrides.some(override=> (override.active === "Y" && override.id.badge === badge && override.id.routingType === routingType && override.id.validationType === "CORNERSTONE"))
}

export const checkForWeldEngOverride = (badge: string, routingType: string, overrides: Override[]) => {
    return overrides.some(override=> (override.active === "Y" && override.id.badge === badge && override.id.routingType === routingType && override.id.validationType === "WELDING ENGINEERING"))
}

export const checkForSuperIntendentOverride = (badge: string, overrides: Override[]) => {
    return overrides.some(override=> (override.active === "Y" && override.id.badge === badge && override.id.validationType === "SUPER INTENDENT"))
}

export const checkForMicPart1Override = (badge: string, overrides: Override[]) => {
    return overrides.some(override=> (override.active === "Y" && override.id.badge === badge && override.id.routingType === "FIT" && override.id.validationType === "MIC PART 1"))
}

export const checkForMicPart2Override = (badge: string, overrides: Override[]) => {
    return overrides.some(override=> (override.active === "Y" && override.id.badge === badge && override.id.routingType === "FIT" && override.id.validationType === "MIC PART 2"))
}