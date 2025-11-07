import React from "react";
import styled from "@emotion/styled";
import {Route, Routes} from "react-router-dom";
import {ROUTES} from "../../constants/Urls";
import HomePage from "../../pages/HomePage";
import ManageOverridesPage from "../../pages/manage-overrides-page/ManageOverridesPage";
import {ErrorScreen} from "@d604/origin-ui";
import LayoutWrapper from "../../utils/LayoutWrapper";
import SearchResultsPage from "../../pages/SearchResultsPage";
import ViewErsRecordPage from "../../pages/view-ers-record-page/ViewErsRecordPage";
import CornerstoneTrainingReviewPage from "../../pages/CornerstoneTrainingReviewPage";
import SysTypeSearchResultsPage from "../../pages/SysTypeSearchResultsPage";


const MainDiv = styled("div")((_) => ({
    flexGrow: 1,
    alignSelf: "flex-start",
    maxHeight: "100%",
    overflowY: "inherit",
    '&::-webkit-scrollbar': {
        display: 'none',
      },
}));

export default function Navigation() {

    return (
        <MainDiv>
            <Routes>
                <Route element={<LayoutWrapper/>}>
                    <Route path={ROUTES.HOME} element={<HomePage/>}/>
                    <Route path={ROUTES.VIEW_ERS_RECORD} element={<ViewErsRecordPage/>}/>
                    <Route path={ROUTES.MANAGE_OVERRIDES} element={<ManageOverridesPage/>}/>
                    <Route path={ROUTES.SEARCH_RESULTS} element={<SearchResultsPage/>}/>
                    {/*<Route path={ROUTES.SEARCH_RESULTS2} element={<SysTypeSearchResultsPage/>}/>*/}
                    <Route path={ROUTES.CORNERSTONE_TRAINING_REVIEW} element={<CornerstoneTrainingReviewPage/>}/>
                </Route>
                <Route path={"*"} element={<ErrorScreen errorCode={"404"} homePath={ROUTES.HOME} showButton={true}
                                                        showPsupInfo={true}/>}/>
            </Routes>
        </MainDiv>
    );
}