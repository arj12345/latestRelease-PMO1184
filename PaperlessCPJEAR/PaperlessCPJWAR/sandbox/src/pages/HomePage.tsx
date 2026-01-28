import React, {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {DispatchType, RootState} from "../redux/store";
import {selectAllErrorCodes, selectErsDetailsBulk, selectMyInfo, selectPreferences} from "../redux/selectors";
import {PageHeader} from "../components/header/PageHeader";
import {Labels, SEARCH_ERROR_ALERT_MESSAGE, SEARCH_ERROR_ALERT_TITLE, StorageKeys} from "../constants/Strings";
import useStorage from "../custom-hooks/useStorage";
import {
    Alert,
    Autocomplete,
    Button,
    Card,
    CardContent,
    CardHeader,
    CircularProgress,
    Collapse,
    TextField
} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {AlertDialogProps, RecentlyViewedAndFavoritesSection, WelcomeCard} from "@d604/origin-ui";
import {ErsRecordIcon} from "../svg/ErsRecordIcon";
import {
    getERSDetails,
    getERSDetailsBulk,
    getErrorCode,
    setAlertDialogProps,
    updateFavoriteErslist,
    updateRecentErslist
} from "../redux/actions";
import axios from "axios";
import {ErrorCode, ErsDetails, ErsPreference, Log} from "../model";
import usePrevious from "../custom-hooks/usePrevious";
import {containSameElements} from "../utils/lists";
import getProcessType from "../utils/ers";
import useQuery from "../custom-hooks/useQuery";
import {MapRoutes} from "../constants/Urls";
import {processErrorByCodeAndLog } from "../redux/selectors/errorCodes/errorCodeUtil";
import myInfo from "../redux/reducers/myInfo";


export default function HomePage() {

    const nav = useNavigate();
    const query = useQuery();
    const dispatch: DispatchType = useDispatch();

    // this was added to support older urls, we are attempting to grab a record query param from the url. The record param is the XREF
    //URLS we currently support:
    //New: https://ebdtw-stg.ebnet.gdeb.com/Mobile_ERS/9Z0TY
    //Old: https://ebdtw-stg.ebnet.gdeb.com/Mobile_ERS/?app=ers&form=view&record=9Z0TY, https://ebdtw-dev.ebnet.gdeb.com/Mobile_ERS/?record=9Z0TY
    const record = query.get('record')

    const [showAlert, setShowAlert] = useStorage(StorageKeys.HOME_ERS_RECORD_ALERT, true);
    const [xref, setXref] = useState('');
    const [xrefInputValue, setXrefInputValue] = useState('');
    const userData = useSelector((state: RootState) => selectMyInfo(state)).data;
    const preferencesData = useSelector((state: RootState) => selectPreferences(state)).data;
    const [isVerifyLoading, setIsVerifyLoading] = useState(false);

    const [sourceToken] = useState(axios.CancelToken.source());

    const recentERS = preferencesData?.recentlyViewedErs || [];
    const favoriteERS = preferencesData?.favoritesErs || [];

    const previousRecentErs = usePrevious<ErsPreference[]>(recentERS || []);
    const previousFavoriteERS = usePrevious<ErsPreference[]>(favoriteERS || []);

    const allErrorCodes = useSelector((state: RootState) => selectAllErrorCodes(state));

    const recentErsState = useSelector((state: RootState) => selectErsDetailsBulk(state, recentERS.map(ers => ers.xref)));
    const favoriteErsState = useSelector((state: RootState) => selectErsDetailsBulk(state, favoriteERS.map(ers => ers.xref)));
    const recentErsData: ErsDetails[] = recentErsState?.map(ersState => ersState.data)?.filter(Boolean) as ErsDetails[] || [];
    const favoriteErsData: ErsDetails[] = favoriteErsState?.map(ersState => ersState.data)?.filter(Boolean) as ErsDetails[] || [];

    const isRecentErsLoading = recentErsState.reduce((acc, wu) => (acc || wu?.isFetching), false);
    const isFavoriteErsLoading = favoriteErsState.reduce((acc, wu) => (acc || wu?.isFetching), false);

    const ersToFetch = [...new Set(recentERS.concat(favoriteERS).map(ers => ers.xref))];


    useEffect(() => {

        if(!record) { // if mobile is opened from an older url with the record (xref) query param, skip over the ersList call, this was causing issues on the view ers record page when we called it before navigating
            if (ersToFetch.length) {
                //check if elements changed
                if (!containSameElements<ErsPreference>(previousRecentErs || [], recentERS, (obj1, obj2) => obj1.xref === obj2.xref) ||
                    !containSameElements<ErsPreference>(previousFavoriteERS || [], favoriteERS, (obj1, obj2) => obj1.xref === obj2.xref)) {

                    dispatch(getERSDetailsBulk({cancelTokenSource: sourceToken}, ersToFetch))
                        .catch((error) => {
                            //Back up in case the bulk getter fails like in local env
                            //console.log(error);
                            ersToFetch.map((xref) => {
                                dispatch(getERSDetails({cancelTokenSource: sourceToken}, xref)).catch(Error)
                            })
                        })
                }


            }
        }
    }, [recentERS, favoriteERS]);

    useEffect(() => {
        // if we were able to grab a record (xref) query param, we want to navigate to the view ers record page and pass in the record (xref)
        if(record){
            nav(MapRoutes.VIEW_ERS_RECORD(record))
        }
    },[])

    function handleAlertOnClose() {
        setShowAlert(false)
    }

    function handleXrefOnChange(xref: string) {
        setXref(xref)
    }

    function handleEnterKeyPress(event: React.KeyboardEvent<HTMLDivElement> & { defaultMuiPrevented?: boolean }) {
        if (event.key === "Enter") {
            handleSearchOnClick();
        }
    }

    async function handleSearchOnClick() {
        setIsVerifyLoading(true);

        try {
            await dispatch(getERSDetails({cancelTokenSource: sourceToken}, xrefInputValue.toUpperCase()));
            await dispatch(updateRecentErslist({cancelTokenSource: null}, xrefInputValue.toUpperCase())).catch(Error);
            nav(xrefInputValue);
        } catch (error) {
            const alertDialogProps: AlertDialogProps = {
                open: true,
                onClose: handleCloseAlertDialog,
                variant: "error"
            };

            const logEntry: Log  = {
                username: userData?.givenname,
                badge: userData?.badge,
                comments: `Invalid HomePage Entry: ${xrefInputValue.toUpperCase()}`,
                errorCode: ``
            }

            processErrorByCodeAndLog(dispatch, alertDialogProps, allErrorCodes, "XREF001", logEntry)
            dispatch(setAlertDialogProps(alertDialogProps));

        } finally {
            setIsVerifyLoading(false);
        }

    }

    function handleCloseAlertDialog() {
        const alertDialogProps: AlertDialogProps = {
            open: false,
            onClose: () => {
            }
        };
        dispatch(setAlertDialogProps(alertDialogProps));
    }

    function handleErsItemClick(xref: string) {
        dispatch(updateRecentErslist({cancelTokenSource: null}, xref));
        nav(xref);
    }

    function onFavoriteClick(xref: string) {
        dispatch(updateFavoriteErslist({cancelTokenSource: sourceToken}, xref));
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
                        disabled={isVerifyLoading}
                        style={{marginTop: '1.5rem'}}
                        freeSolo //TODO remove this once we have services to pull the list of xrefs by first few characters
                        autoComplete
                        autoHighlight
                        fullWidth
                        options={ersToFetch || []}
                        value={xref}
                        onChange={(event, newValue) => {
                            handleXrefOnChange(newValue ?? "")
                        }}
                        onInputChange={(event, value) => {
                            setXrefInputValue(value.toUpperCase())
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}

                                variant={"filled"}
                                helperText='Example: 6F276'
                                onKeyDown={handleEnterKeyPress}
                                inputProps={{
                                    ...params.inputProps,
                                    maxLength: 5,
                                    style: {...params.inputProps.style, textTransform: 'uppercase'}
                                }}
                                label="XREF"
                            />
                        )}
                    />
                    <div style={{display: "flex", marginTop: '1.5rem'}}>
                        <div style={{flex: 1}}/>
                        <Button onClick={handleSearchOnClick} variant={"contained"}
                                disabled={xrefInputValue.length < 5 || isVerifyLoading}>Search {isVerifyLoading ?
                            <CircularProgress sx={{marginLeft: '.25rem'}} size={25}/> : ''}</Button>
                    </div>
                </CardContent>
            </Card>
            <RecentlyViewedAndFavoritesSection
                recentlyViewedListCardProps={
                    {
                        listItems: recentERS.map((ers) => {
                            const xref = ers.xref;
                            const ersData = recentErsData.find(ers => ers.xref.trim() === xref.trim());
                            return {
                                key: xref || '',
                                primaryText: `${ersData?.xref} / Seq ${ersData?.sequence}`,
                                secondaryText: `Hull: ${ersData?.hull} • Joint: ${ersData?.jointNum} • Drawing: ${ersData?.drawing} • Rev: ${ersData?.rev} • IC1: ${ersData?.Info.ic1} `,
                                dateCreated: new Date(ers.dateCreated),
                                onFavoriteClick: onFavoriteClick,
                                onClick: handleErsItemClick,
                                SvgIcon: <ErsRecordIcon style={{height: '1.5rem'}}/>,
                                isFavorited: favoriteERS.findIndex(ers => ers.xref === xref) !== -1

                            }
                        }),
                        isLoading: isRecentErsLoading
                    }}
                favoritesListCardProps={
                    {
                        listItems: favoriteERS.map((ers) => {
                            const xref = ers.xref;
                            const ersData = favoriteErsData.find(ers => ers.xref === xref);
                            return {
                                key: xref || '',
                                primaryText: `${ersData?.xref} / Seq ${ersData?.sequence}`,
                                secondaryText: `Hull: ${ersData?.hull} • Joint: ${ersData?.jointNum} • Drawing: ${ersData?.drawing} • Rev: ${ersData?.rev} `,
                                dateCreated: new Date(ers.dateCreated),
                                onFavoriteClick: onFavoriteClick,
                                onClick: handleErsItemClick,
                                SvgIcon: <ErsRecordIcon style={{height: '1.5rem'}}/>,
                                isFavorited: true
                            }
                        }),
                        isLoading: isFavoriteErsLoading
                    }}
            />
        </>
    )
}