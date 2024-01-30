import React from "react";
import {OriginBreadcrumbs, UnderConstructionPage} from "@d604/origin-ui";
import {useParams} from "react-router-dom";
import {ROUTES} from "../constants/Urls";
import {PageHeader} from "../components/header/PageHeader";
import {Labels} from "../constants/Strings";
import AdvancedSearchDialog from "../components/dialogs/AdvancedSearchDialog";

export default function ManageOverridesPage() {

    return (
        <>
            <PageHeader title={Labels.MANAGE_OVERRIDES_TITLE}/>
            <UnderConstructionPage/>
        </>
    );
}