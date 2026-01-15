import React, {useState} from "react";
import {AlertDialogProps, HeadCell, OriginTable, Row} from "@d604/origin-ui";
import {ROUTES} from "../constants/Urls";
import {PageHeader} from "../components/header/PageHeader";
import {Labels, SEARCH_ERROR_ALERT_MESSAGE, SEARCH_ERROR_ALERT_TITLE} from "../constants/Strings";
import useQuery from "../custom-hooks/useQuery";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "../redux/store";
import {selectAllErrorCodes, selectHullOrJointSearchRequest, selectPreferences} from "../redux/selectors";
import {
    searchErsByHullOrJoint,
    setAlertDialogProps,
    updateFavoriteErslist,
    updateRecentErslist
} from "../redux/actions";
import {useNavigate} from "react-router-dom";
import {Checkbox, Skeleton, Typography} from "@mui/material";
import {HullOrJointResult} from "../model/ers/ErsSearch";
import {Favorite, FavoriteBorder} from "@mui/icons-material";
import {ErsRecordIcon} from "../svg/ErsRecordIcon";
import ersDataAdapter from "../utils/ersDataAdapter";
import { setErrorByCode } from "../redux/selectors/errorCodes/errorCodeUtil";


const COLUMN_ITEMS: HeadCell[] =  [
    {id: 'actions', label: 'Favorite', variant: "action"},
    {id: 'xref', label: 'XREF', variant: "data"},
    {id: 'hull', label: 'Hull Serial', variant: "data", },
    {id: 'jointNum', label: 'Joint Number', variant: "data"},
    {id: 'drawing', label: 'Drawing', variant: "data"},
    {id: 'swssStatus', label: 'SWSS Status', variant: "data"},
    {id: 'cpjStatus', label: 'CPJ Status', variant: "data"}
]

export default function SearchResultsPage() {

    const query = useQuery();
    const dispatch = useDispatch();
    const nav = useNavigate();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [columns, setColumns] = useState(COLUMN_ITEMS);

    const hull = query.get('hull') ||'', joint = query.get('joint') ||'';

    const ersRecords = useSelector((state: RootState)=> selectHullOrJointSearchRequest(state, hull, joint));
    const ersRecordsData = ersRecords?.data?.result || [];
    const isLoading = !!ersRecords?.isFetching && !ersRecords?.data;
    const ersRecordsQuantity = ersRecordsData.length;

    const preferencesData = useSelector((state:RootState) => selectPreferences(state))?.data;
    const favoriteERS = preferencesData?.favoritesErs || [];

    const allErrorCodes = useSelector((state: RootState) => selectAllErrorCodes(state));

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {}
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function displayFavoriteCell(ers: HullOrJointResult): JSX.Element{
        const isFavorited = favoriteERS.findIndex(fav=> fav.xref === ers.xref) !== -1;
        return <Checkbox checked={isFavorited}
            onClick={(e) => onFavoriteClick(ers.xref, e)}
            icon={
            <FavoriteBorder/>}
            color={"error"}
            checkedIcon={
                <Favorite/>
            }/>
    }

    function displayXrefCell(ers: HullOrJointResult): JSX.Element{
        return  <div style={{display:'flex', justifyItems:'center', alignItems:'center', gap:'1rem'}}>
        <ErsRecordIcon style ={{width: 24, height: 24}}/>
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

    React.useEffect(()=>{
        if(!!hull && !!joint){
            if(!ersRecords?.data){
                dispatch(searchErsByHullOrJoint({cancelTokenSource:null}, hull, joint))
            }
        }else{
            dispatch(setAlertDialogProps(alertDialogProps));
        }

    },[hull, joint]);

    React.useEffect(()=>{
        if(ersRecords?.data && (!ersRecords?.data.result)){
            setErrorByCode(dispatch, alertDialogProps, allErrorCodes, "XREF002")

            dispatch(setAlertDialogProps(alertDialogProps));
        }

    },[ersRecords])

    function handleErsItemClick(xref: string) {
        dispatch(updateRecentErslist({cancelTokenSource:null}, xref));
        nav(`/Mobile_ERS/${xref}`);
    }

    function onFavoriteClick(xref: string, event: React.MouseEvent<HTMLButtonElement>){
        // added in the event.stopPropagation to stop the onRowClick from overwriting the favorite button click
        event.stopPropagation()
        dispatch(updateFavoriteErslist({cancelTokenSource:null}, xref));
    }

    return (
        <React.Fragment>
            <PageHeader title={Labels.SEARCH_RESULTS_TITLE}/>
            {isLoading?<Skeleton
                style={{height:'calc(100vh - 20rem)', width:'100%'}}
                variant="rounded"
                animation={"wave"}
                />:
            <div >
                <Typography 
                    style={{display:'flex', marginBottom:'1.5rem'}} 
                    component={'div'}>
                        We found&nbsp;
                        <Typography style={{fontWeight:'bold'}}>{ersRecordsQuantity}</Typography>
                        &nbsp;matching results!
                </Typography>
                <OriginTable
                        id={"SearchERSRecords"}
                        responsiveProps={{
                            isEnabled: true,
                        }}
                        paginationProps={{
                            rowsPerPage: 15,
                            rowsPerPageOptions: [5, 10, 15, 20, 30, 50],
                        }}
                        dataTitle={"ERS Records"}
                        columns={columns}
                        setColumns={setColumns}
                        onRowClick={(row)=> handleErsItemClick(row['xref'].value)}
                        rows={ersDataAdapter(ersRecordsData, displayFavoriteCell, displayXrefCell)} 
                        uniqueKeyMapper={uniqueRowKeyMapper}                       
                    />
            </div>}
        </React.Fragment>
    );
}
