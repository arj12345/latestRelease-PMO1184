import React from "react";
import {OriginBreadcrumbs} from "@d604/origin-ui";
import {ROUTES} from "../constants/Urls";
import {PageHeader} from "../components/header/PageHeader";
import { useParams } from "react-router-dom";
import {Labels} from "../constants/Strings";

export default function ViewErsRecordPage() {

    const {xref = ""} = useParams()

    return (
        <>
            <PageHeader title={Labels.VIEW_ERS_RECORD_TITLE(xref)}/>
        </>
    );
}