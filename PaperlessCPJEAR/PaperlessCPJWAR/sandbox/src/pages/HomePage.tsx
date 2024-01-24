import React, {useEffect, useState} from "react";
import {useSelector, useDispatch} from "react-redux";
import {DispatchType, RootState} from "../redux/store";
import {selectErsDetails, selectErsDetailsBulk, selectMyInfo, selectPreferences} from "../redux/selectors";
import {PageHeader} from "../components/header/PageHeader";
import {Labels, StorageKeys} from "../constants/Strings";
import useStorage from "../custom-hooks/useStorage";
import {Alert, Autocomplete, Button, Card, CardContent, CardHeader, Collapse, TextField} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {RecentlyViewedAndFavoritesSection, WelcomeCard} from "@d604/origin-ui";
import {ErsRecordIcon} from "../svg/ErsRecordIcon";
import { getERSDetailsBulk, getERSDetails, updatePreferences, updateFavoriteErslist, updateRecentErslist } from "../redux/actions";
import axios from "axios";
import { ErsDetails } from "../model";




export default function HomePage() {

    const nav = useNavigate();
    const dispatch: DispatchType = useDispatch();

    const [showAlert, setShowAlert] = useStorage(StorageKeys.HOME_ERS_RECORD_ALERT, true);
    const [xref, setXref] = useState('')
    const [xrefInputValue, setXrefInputValue] = useState('')
    const userData = useSelector((state: RootState) => selectMyInfo(state)).data;
    const preferencesData = useSelector((state:RootState) => selectPreferences(state)).data;

    const [sourceToken] = useState(axios.CancelToken.source())

    const recentERS = preferencesData?.recentlyViewedErs || [];
    const favoriteERS = preferencesData?.favoritesErs || [];

    const recentErsState = useSelector((state: RootState)=> selectErsDetailsBulk(state, recentERS.map(ers=>ers.xref)));
    const favoriteErsState = useSelector((state: RootState)=> selectErsDetailsBulk(state, favoriteERS.map(ers=>ers.xref)));
    const recentErsData : ErsDetails[] = recentErsState?.map(ersState=> ersState.data)?.filter(Boolean) as ErsDetails[] || [];
    const favoriteErsData: ErsDetails[] = favoriteErsState?.map(ersState=> ersState.data)?.filter(Boolean)  as ErsDetails[] || [];

    const isRecentErsLoading = recentErsState.reduce((acc, wu) => (acc||(!!wu?.isFetching)), false);
    const isFavoriteErsLoading = favoriteErsState.reduce((acc, wu) => (acc||(!!wu?.isFetching)), false);

    const ersToFetch = [...new Set(recentERS.concat(favoriteERS).map(ers=> ers.xref))];
    useEffect(()=>{
            
                if(ersToFetch.length){

                    dispatch(getERSDetailsBulk({cancelTokenSource:sourceToken}, ersToFetch))
                    .catch((error)=>{
                        //Back up in case the bulk getter fails like in local env
                        console.log(error);
                        ersToFetch.map((xref)=>{
                            dispatch(getERSDetails({cancelTokenSource:sourceToken}, xref))
                        })
                    })
                    
                }
            
  
    },[recentERS, favoriteERS])

    function handleAlertOnClose() {
        setShowAlert(false)
    }

    function handleXrefOnChange(xref: string) {
        setXref(xref)
    }

    function handleSearchOnClick() {
        dispatch(updateRecentErslist({cancelTokenSource:null}, xrefInputValue));
        nav(xrefInputValue)
    }

    function handleErsItemClick(xref: string) {
        dispatch(updateRecentErslist({cancelTokenSource:null}, xref));
        nav(xref);
    }

    function onFavoriteClick(xref: string){
        dispatch(updateFavoriteErslist({cancelTokenSource:sourceToken}, xref));
    }

    return (
        <>
            <PageHeader title={Labels.HOME_TITLE}/>
            <WelcomeCard badge={userData?.badge} deptNum={userData?.departmentnumber} firstName={userData?.givenname}
                         lastName={userData?.surname}/>
            <Card style={{marginTop: '1.5rem', marginBottom: '1.5rem'}}>
                <CardHeader
                    title={"Search for an ERS Record"}
                />
                <CardContent>
                    <Collapse in={showAlert}>
                        <Alert severity={'info'} onClose={handleAlertOnClose}>
                            This operation is accessible anywhere in
                            the application from the App Bar above.
                        </Alert>
                    </Collapse>

                    <Autocomplete
                        style={{marginTop: '1.5rem'}}
                        freeSolo //TODO remove this once we have services to pull the list of xrefs by first few characters
                        autoComplete
                        autoHighlight
                        fullWidth
                        options={ersToFetch||[]}
                        value={xref}
                        onChange={(event, newValue) => {
                            handleXrefOnChange(newValue ?? "")
                        }}
                        onInputChange={(event, value) => {
                            setXrefInputValue(value)
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                variant={"filled"}
                                helperText='Example: 6F276'
                                inputProps={{...params.inputProps, maxLength: 5}}
                                label="XREF"
                            />
                        )}
                    />
                    <div style={{display: "flex", marginTop: '1.5rem'}}>
                        <div style={{flex: 1}}/>
                        <Button onClick={handleSearchOnClick} variant={"contained"}
                                disabled={xrefInputValue.length < 5}>Search</Button>
                    </div>
                </CardContent>
            </Card>
            <RecentlyViewedAndFavoritesSection
                recentlyViewedListCardProps={
                    {
                        listItems: recentERS.map((ers)=>{
                            const xref = ers.xref;
                            const ersData = recentErsData.find(ers=> ers.xref === xref);
                            return {
                                key: xref || '',
                                primaryText: `${ersData?.xref} / Seq ${ersData?.sequence}`,
                                secondaryText: `Hull: ${ersData?.hull} • Joint: ${ersData?.jointNum} • Drawing: ${ersData?.drawing} • Rev: ${ersData?.rev} `,
                                dateCreated: new Date(ers.dateCreated),
                                onFavoriteClick: onFavoriteClick,
                                onClick: handleErsItemClick,
                                SvgIcon: <ErsRecordIcon/>,
                                isFavorited: favoriteERS.findIndex(ers=> ers.xref ===xref) !== -1

                            }
                        }),
                        isLoading: isRecentErsLoading
                    }}
                favoritesListCardProps={
                    {
                    listItems: favoriteERS.map((ers)=>{
                        const xref = ers.xref;
                        const ersData = favoriteErsData.find(ers=> ers.xref === xref);
                        return {
                            key: xref || '',
                            primaryText: `${ersData?.xref} / Seq ${ersData?.sequence}`,
                            secondaryText: `Hull: ${ersData?.hull} • Joint: ${ersData?.jointNum} • Drawing: ${ersData?.drawing} • Rev: ${ersData?.rev} `,
                            dateCreated: new Date(ers.dateCreated),
                            onFavoriteClick: onFavoriteClick,
                            onClick: handleErsItemClick,
                            SvgIcon: <ErsRecordIcon/>,
                            isFavorited: true
                        }
                    }),
                    isLoading: isFavoriteErsLoading
                }}
            />
        </>
    )
}