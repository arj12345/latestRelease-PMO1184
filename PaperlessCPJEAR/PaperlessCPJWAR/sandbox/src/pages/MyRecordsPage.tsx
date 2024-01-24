import React from "react";
import {OriginBreadcrumbs, UnderConstructionPage} from "@d604/origin-ui";
import {ROUTES} from "../constants/Urls";
import {PageHeader} from "../components/header/PageHeader";
import {Labels} from "../constants/Strings";
import AdvancedSearchDialog from "../components/dialogs/AdvancedSearchDialog";

export default function MyRecordsPage() {
    return (
        <>
            <PageHeader title={Labels.MY_RECORDS_TITLE}/>
            <UnderConstructionPage/>
        </>
    );
}