import React from "react";
import {OriginBreadcrumbs, UnderConstructionPage} from "@d604/origin-ui";
import {ROUTES} from "../constants/Urls";
import {PageHeader} from "../components/header/PageHeader";
import {Labels} from "../constants/Strings";
import AdvancedSearchDialog from "../components/dialogs/AdvancedSearchDialog";

export default function SearchResultsPage() {

    return (
        <>
            <PageHeader title={Labels.SEARCH_RESULTS_TITLE}/>
            <UnderConstructionPage/>
        </>
    );
}