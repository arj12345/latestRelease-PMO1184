import React, { useState } from "react";
import {AlertDialogProps} from "@d604/origin-ui";
import {ROUTES} from "../constants/Urls";
import {PageHeader} from "../components/header/PageHeader";
import {Labels, SEARCH_ERROR_ALERT_MESSAGE, SEARCH_ERROR_ALERT_TITLE} from "../constants/Strings";
import useQuery from "../custom-hooks/useQuery";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { selectHullOrJointSearchRequest, selectPreferences } from "../redux/selectors";
import { searchErsByHullOrJoint, setAlertDialogProps, updateFavoriteErslist, updateRecentErslist } from "../redux/actions";
import { useNavigate } from "react-router-dom";
import { Checkbox, Grid, ListItem, ListItemButton, ListItemIcon, ListItemText, Paper, Skeleton, Typography, Button, styled } from "@mui/material";
import { HullOrJointResult } from "../model/ers/ErsSearch";
import { Favorite, FavoriteBorder } from "@mui/icons-material";
import { ErsRecordIcon } from "../svg/ErsRecordIcon";
import AdvancedSearchDialog from "../components/dialogs/AdvancedSearchDialog";

const ListItemButtonWrapper = styled(ListItemButton)(({theme}) => ({
    borderRadius:'1rem'
}));


export default function SearchResultsPage() {
    const query = useQuery();
    const dispatch = useDispatch();
    const nav = useNavigate();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const hull = query.get('hull') ||'', joint = query.get('joint') ||'';

    const ersRecords = useSelector((state: RootState)=> selectHullOrJointSearchRequest(state, hull, joint));
    const ersRecordsData = ersRecords?.data?.result || [];
    const isLoading = !!ersRecords?.isFetching && !!!ersRecords?.data;
    const ersRecordsQuantity = ersRecordsData.length;

    const preferencesData = useSelector((state:RootState) => selectPreferences(state))?.data;
    const favoriteERS = preferencesData?.favoritesErs || [];

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {}
        };
        dispatch(setAlertDialogProps(alertDialogProps));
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
            dispatch(setAlertDialogProps(alertDialogProps));
        }

    },[ersRecords])


    function handleErsItemClick(xref: string) {
        dispatch(updateRecentErslist({cancelTokenSource:null}, xref));
        nav(`/Mobile_ERS/${xref}`);
    }

    function onFavoriteClick(xref: string){
        dispatch(updateFavoriteErslist({cancelTokenSource:null}, xref));
    }
   

    return (
        <React.Fragment>
            <AdvancedSearchDialog isOpen={isOpen} setIsOpen={setIsOpen}/>
            <div style={{display:'flex', alignContent:'center', verticalAlign:'center', alignItems:'center'}}>
                <PageHeader title={Labels.SEARCH_RESULTS_TITLE}/>
                <div style={{flex:1}}/>
                <Button variant="contained" onClick={()=> setIsOpen(true)}>Edit Criteria</Button>

            </div>
            {isLoading?<Skeleton
                style={{height:'calc(100vh - 20rem)', width:'100%'}}
                variant="rounded"
                animation={"wave"}
                />:
            <div>
                <Typography 
                    style={{display:'flex', marginBottom:'1.5rem'}} 
                    component={'div'}>
                        We found&nbsp;
                        <Typography style={{fontWeight:'bold'}} color ={'primary'}>{ersRecordsQuantity}</Typography>
                        &nbsp;matching results!
                </Typography>
                <Grid
                    rowGap={1}
                    container
                    direction="column"
                    justifyContent="flex-start"
                    alignItems="stretch"
                    >
                    {ersRecordsData.map((ers)=>{
                        return <Grid item key ={ers.xref}>
                            <ErsListItem 
                                ers={ers} 
                                isFavorited={favoriteERS.findIndex(fav=> fav.xref === ers.xref) !== -1} 
                                onFavoriteClick={onFavoriteClick} 
                                onClick={handleErsItemClick}/>
                        </Grid>
                    })}

                </Grid>

            </div>}
        </React.Fragment>
    );
}

interface ErsItemProps {
    ers: HullOrJointResult,
    isFavorited: boolean
    onFavoriteClick: (xref: string) => void
    onClick: Function
}
function ErsListItem ({ers, isFavorited, onFavoriteClick, onClick}: ErsItemProps){
    return <Paper>
            <ListItem disablePadding secondaryAction={
                                <Checkbox checked={!!isFavorited}
                                          onClick={() => onFavoriteClick(ers.xref)}
                                          icon={
                                            <FavoriteBorder/>}
                                          color={"error"}
                                          checkedIcon={
                                              <Favorite/>}
                                />}>
                                <ListItemButtonWrapper onClick={() => onClick(ers.xref)}>
                                    <ListItemIcon>
                                        <ErsRecordIcon style ={{width: 24, height: 24}}/>
                                    </ListItemIcon>
                                    <ListItemText 
                                        primary={ers.xref} 
                                        secondary={`Hull: ${ers?.hull} • Joint: ${ers?.jointNum} • Drawing: ${ers?.drawing} `}/>
                                </ListItemButtonWrapper>
            </ListItem>
    </Paper>
}
