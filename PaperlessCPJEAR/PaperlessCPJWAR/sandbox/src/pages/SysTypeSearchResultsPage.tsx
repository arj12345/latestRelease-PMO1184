import { AlertDialogProps, HeadCell, OriginTable, Row } from "@d604/origin-ui";
import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { Checkbox, Skeleton, Typography } from "@mui/material";
import React, {useCallback, useEffect, useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "../components/header/PageHeader";
import {Labels, PROCESS_TYPES, SEARCH_ERROR_ALERT_MESSAGE, SEARCH_ERROR_ALERT_TITLE} from "../constants/Strings";
import { ROUTES } from "../constants/Urls";
import useQuery from "../custom-hooks/useQuery";
import {SystemTypeAndLeadTradeSearchResult, SystemTypeAndLeadTradeSearchResults} from "../model/ers/ErsSearch";
import {
    searchXREFsByHullOrSystemTypeOrLeadTrade,
    // searchErsBySystemTypeAndLeadTrade,
    setAlertDialogProps,
    updateFavoriteErslist,
    updateRecentErslist
} from "../redux/actions";
import {
    getAllXREFsByHullSystemTypeLeadTrade,
    getAllXREFsByHullSystemTypeLeadTradeForSearch,
    selectHullOrSystemTypeOrLeadTradeSearchRequest,
    selectPreferences
} from "../redux/selectors";
import store, { RootState } from "../redux/store";
import { ErsRecordIcon } from "../svg/ErsRecordIcon";
import ersDataAdapterSystemType from "../utils/ersDataAdapterSystemType";
import {SequenceErsDetails, SequenceErsInfo} from "../model";
import {SequenceWeldProcedure} from "../model/ers/Ers";

// xref: string,
// sequence: string,
// ship: string,
// drawing: string,
// joint: string,
// rev: string,
// workorder: string,

const COLUMN_ITEMS: HeadCell[] = [
    // commented out favorites for now, was not working. Rowclick overrides favorite button click
    // and just brings you directly to the xref
    //{ id: 'actions', label: 'Favorite', variant: "action"},
    { id: 'xref', label: 'XREF', variant: "data" },
    { id: 'ship', label: 'Ship', variant: "data" },
    { id: 'sys', label: 'System Type', variant: "data" },
    { id: 'lt', label: 'Lead Trade', variant: "data" },
    { id: 'workorder', label: 'Work Order', variant: "data" },
    { id: 'sequence', label: 'Sequence', variant: "data" },
    { id: 'nextjob', label: 'Next Job', variant: "data" },
    { id: 'drawing', label: 'Drawing', variant: "data" },
    { id: 'joint', label: 'Joint', variant: "data" },
    { id: 'part1', label: 'Part1', variant: "data" },
    { id: 'part2', label: 'Part2', variant: "data" },
    {id: 'swssStatus', label: 'SWSS Status', variant: "data"},
    {id: 'cpjStatus', label: 'CPJ Status', variant: "data"}
]

//This class was created as part of PMO-798 flex hose. We initially wanted to expand the search functionality but turns out that will be done in the OWL application
//Leaving this code here for now since we put a lot of time into it and we may need it again at some point in the future. For now this class is not called anywhere in the code
export default function SysTypeSearchResultsPage() {

    const query = useQuery();
    const dispatch = useDispatch();
    const nav = useNavigate();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [columns, setColumns] = useState(COLUMN_ITEMS);
    const [isLoading, setIsLoading] = useState<boolean>(false)
    // const [searchCounter, setSearchCounter] = useState(0);
    const searchCounter = React.useRef<number>();


    const hullSerial = query.get('hullSerial') || '', systemType = query.get('systemType') || '', leadTrade = query.get('leadTrade') || '', nextJob = query.get('nextJob') || '';

    // const ersRecords = useSelector((state: RootState) => selectHullOrSystemTypeOrLeadTradeSearchRequest(state, "1", "100", hullSerial, systemType, leadTrade));
    // const ersRecordsData = ersRecords?.data?.xrefDataList || [];
    //debugger
    const ersRecordsAll = useSelector((state: RootState) => getAllXREFsByHullSystemTypeLeadTradeForSearch(state, 10, hullSerial, systemType, leadTrade, nextJob));
    //console.log("NEW TESTTT")
    //console.log(store.getState())
    //debugger


    //const isLoading = !!ersRecordsAll?.isFetching && !ersRecords?.data;

    // const ersRecordsQuantity = ersRecordsData.length;

    // const ersRecordsAll = useSelector((state: RootState)=> getAllXREFsByHullSystemTypeLeadTrade(state, 4, hullSerial, systemType, leadTrade));
    // const ersRecordsData2 = ersRecordsAll?.data?.xrefDataList || [];
    // const isLoading = !!ersRecords?.isFetching && !ersRecords?.data;
    // const ersRecordsQuantity = ersRecordsData.length;

    const preferencesData = useSelector((state: RootState) => selectPreferences(state))?.data;
    const favoriteERS = preferencesData?.favoritesErs || [];

    //had not quite gotten the isLoading working when we decided to remove this search, commenting out for now
    // const hasAllDataLoaded = useEffect(()=>{
    //      let allDataLoaded = false
    //
    //     // ersRecordsAll.forEach((result: SystemTypeAndLeadTradeSearchResults) => {
    //     //     allDataLoaded = result.isLoading === false;
    //     // });
    //
    //      // loop through each set of results and make sure none of them are tagged as isLoading === true. If they are, break out of the for loop
    //     for (let result of ersRecordsAll) {
    //         allDataLoaded = result.isLoading === false
    //         if (!allDataLoaded) break;
    //     }
    //
    //
    //     setIsLoading(allDataLoaded);
    // }, [ersRecordsAll]);





    function getSearchRecords() {

        const allFoundSearchRecords: any[] = []

        ersRecordsAll?.forEach((y: any) => {

            allFoundSearchRecords.push(...y.xrefDataList)

        })

        searchCounter.current = allFoundSearchRecords.length

        return allFoundSearchRecords
    }

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => { }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function displayFavoriteCell(ers: SystemTypeAndLeadTradeSearchResult): JSX.Element {
        const isFavorited = favoriteERS.findIndex(fav => fav.xref === ers.xref) !== -1;
        return <Checkbox checked={isFavorited}
            onClick={() => onFavoriteClick(ers.xref)}
            icon={
                <FavoriteBorder />}
            color={"error"}
            checkedIcon={
                <Favorite />
            } />
    }

    function displayXrefCell(ers: SystemTypeAndLeadTradeSearchResult): JSX.Element {
        return <div style={{ display: 'flex', justifyItems: 'center', alignItems: 'center', gap: '1rem' }}>
            <ErsRecordIcon style={{ width: 24, height: 24 }} />
            <div >
                <Typography variant="subtitle2">{ers.xref}</Typography>

                {/* <Typography variant='caption' color='textSecondary'>Lorem ipsum</Typography> TODO: 6/5/24 Note should show Sequence e.g. "Seq 02"  Currently service does not provide this data. */}
            </div>
        </div>
    }

    function uniqueRowKeyMapper(datum: Row): string {
        return datum.xref.value;
    }


    const alertDialogProps: AlertDialogProps = {
        title: SEARCH_ERROR_ALERT_TITLE,
        message: SEARCH_ERROR_ALERT_MESSAGE,
        action: "Take me home",
        onAction: () => nav(ROUTES.HOME),
        open: true,
        onClose: handleCloseAlertDialog,
        variant: "error"
    };

    //React.useEffect(() => {
        // if(!!hullSerial && !!systemType){
        //     if(!ersRecords?.data){
        //         dispatch(searchXREFsByHullOrSystemTypeOrLeadTrade({cancelTokenSource:null}, "1", "100", hullSerial, systemType, leadTrade)) //STAGE example
        //         // dispatch(searchErsBySystemTypeAndLeadTrade({cancelTokenSource:null}, systemType, leadTrade))
        //     }
        // }else{
        //     dispatch(setAlertDialogProps(alertDialogProps));
        // }

    //}, [hullSerial, systemType]);

    // React.useEffect(()=>{
    //     if(ersRecords?.data && (!ersRecords?.data.xrefDataList)){
    //         dispatch(setAlertDialogProps(alertDialogProps));
    //     }

    // },[ersRecords])

    function handleErsItemClick(xref: string) {
        dispatch(updateRecentErslist({ cancelTokenSource: null }, xref));
        nav(`/Mobile_ERS/${xref}`);
    }

    function onFavoriteClick(xref: string) {
        dispatch(updateFavoriteErslist({ cancelTokenSource: null }, xref));
    }

    return (
        <React.Fragment>
            <PageHeader title={Labels.SEARCH_RESULTS_TITLE} />
            {isLoading ? <Skeleton
                style={{ height: 'calc(100vh - 20rem)', width: '100%' }}
                variant="rounded"
                animation={"wave"}
            /> :
                <div >
                    <Typography
                        style={{ display: 'flex', marginBottom: '1.5rem' }}
                        component={'div'}>
                        We found&nbsp;
                        {/* <Typography style={{fontWeight:'bold'}}>{ersRecordsQuantity}</Typography> */}
                        {/* <Typography style={{fontWeight:'bold'}}>{ersRecordsAll[0].totalResults}</Typography> */}
                        <Typography style={{ fontWeight: 'bold' }}>{searchCounter.current}</Typography>
                        &nbsp;matching results!
                    </Typography>
                    <OriginTable
                        id={"SearchERSRecords"}
                        responsiveProps={{
                            isEnabled: true,
                        }}
                        paginationProps={{
                            rowsPerPage: 100,
                            rowsPerPageOptions: [25, 50, 100],
                        }}
                        dataTitle={"ERS Records"}
                        columns={columns}
                        setColumns={setColumns}
                        onRowClick={(row) => handleErsItemClick(row['xref'].value)}
                        rows={ersDataAdapterSystemType(getSearchRecords(), displayFavoriteCell, displayXrefCell)}
                        uniqueKeyMapper={uniqueRowKeyMapper}
                    />
                </div>}
        </React.Fragment>
    );
}
