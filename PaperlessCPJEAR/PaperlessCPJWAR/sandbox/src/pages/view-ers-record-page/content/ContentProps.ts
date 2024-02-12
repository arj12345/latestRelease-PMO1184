import {ErsDetails} from "../../../model";
import {AlertProps} from "@d604/origin-ui";
import {ErsRecordDetailsCard} from "../card/ErsRecordDetailsCard";
import React from "react";


export interface ContentProps {
    ersDetails: ErsDetails,
    selectedSequence?: string,
    addAlert: (alert: AlertProps) => void
    isCurrentSequence?: boolean
    processType?: string
}