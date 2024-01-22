import React, {useState} from "react";
import {useSelector} from "react-redux";
import {RootState} from "../redux/store";
import {selectMyInfo} from "../redux/selectors";
import {PageHeader} from "../components/header/PageHeader";
import {Labels, StorageKeys} from "../constants/Strings";
import useStorage from "../custom-hooks/useStorage";
import {Alert, Autocomplete, Button, Card, CardContent, CardHeader, Collapse, TextField} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {RecentlyViewedAndFavoritesSection, WelcomeCard} from "@d604/origin-ui";
import {ErsRecordIcon} from "../svg/ErsRecordIcon";


export default function HomePage() {

    const nav = useNavigate()

    const [showAlert, setShowAlert] = useStorage(StorageKeys.HOME_ERS_RECORD_ALERT, true);
    const [xref, setXref] = useState('')
    const [xrefInputValue, setXrefInputValue] = useState('')
    const userData = useSelector((state: RootState) => selectMyInfo(state)).data

    function handleAlertOnClose() {
        setShowAlert(false)
    }

    function handleXrefOnChange(xref: string) {
        setXref(xref)
    }

    function handleSearchOnClick() {
        nav(xref)
    }

    function handleErsItemClick(xref:string){
        nav(xref)
    }

    return (
        <>
            <PageHeader title={Labels.HOME_TITLE}/>
            <WelcomeCard badge={userData?.badge} deptNum={userData?.departmentnumber} firstName={userData?.givenname}
                         lastName={userData?.surname}/>
            <Card style={{marginTop: '1.5rem', marginBottom:'1.5rem'}}>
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
                        options={["6F276"]}
                        value={xref}
                        onChange={(event, newValue) => {
                            handleXrefOnChange(newValue ?? "")
                        }}
                        onInputChange={(event, value) => {setXrefInputValue(value)}}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                variant={"filled"}
                                helperText = 'Example: 6F276'
                                inputProps={{...params.inputProps, maxLength: 5}}
                                label="XREF"
                            />
                        )}
                    />
                    <div style={{display: "flex", marginTop: '1.5rem'}}>
                        <div style={{flex: 1}}/>
                        <Button onClick={handleSearchOnClick} variant={"contained"} disabled={xrefInputValue.length < 5}>Search</Button>
                    </div>
                </CardContent>
            </Card>
            <RecentlyViewedAndFavoritesSection
                recentlyViewedProps={
                    {
                        list:[
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                            // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                            // {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                             {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                             {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                             {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                             {key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date('Mar 12 2012 10:00:00 AM')},
                             {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date()},
                             {key:'6F278', primaryText:'6F278 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', dateCreated: new Date('Mar 12 2013 10:00:00 AM')},
                        ],
                        onFavoriteClick:()=>{},
                        onListItemClick:handleErsItemClick,
                        SvgIcon: <ErsRecordIcon/>
                    }}
                    
                favoritesProps={
                    {
                        list:[
                                 //{key:'6F276', primaryText:'6F276 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true,dateCreated: new Date()},
                                // {key:'6F277', primaryText:'6F277 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date()},
                                // {key:'6F278', primaryText:'6F278 / Seq 02', secondaryText: 'Hull: 100 - Joint: J1234 - Drawing: A000-1234 - Rev: D', isFavorited:true, dateCreated: new Date()},
                        ],
                        onFavoriteClick:()=>{},
                        onListItemClick:handleErsItemClick,
                        SvgIcon: <ErsRecordIcon/>
                    }}/>

        </>
    )
}