import React, {useState} from "react";
import WelcomeCard from "./card/WelcomeCard";
import {useSelector} from "react-redux";
import {RootState} from "../../redux/store";
import {selectMyInfo} from "../../redux/selectors";
import {PageHeader} from "../../components/header/PageHeader";
import {Labels, StorageKeys} from "../../constants/Strings";
import useStorage from "../../custom-hooks/useStorage";
import {Alert, Autocomplete, Button, Card, CardContent, CardHeader, Collapse, Divider, TextField} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { MapRoutes } from "../../constants/Urls";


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

    return (
        <>
            <PageHeader title={Labels.HOME_TITLE}/>
            <WelcomeCard badge={userData?.badge} deptNum={userData?.departmentnumber} firstName={userData?.givenname}
                         lastName={userData?.surname}/>
            <Card style={{marginTop: '1.5rem'}}>
                <CardHeader
                    title={"Search for an ERS Record"}
                />
                <Divider/>
                <CardContent>
                    <Collapse in={showAlert}>
                        <Alert severity={'info'} onClose={handleAlertOnClose}>
                            This operation is accessible anywhere in
                            the application from the App Bar above.
                        </Alert>
                    </Collapse>

                    <Autocomplete
                        style={{marginTop: '1rem'}}
                        freeSolo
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
                                inputProps={{...params.inputProps, maxLength: 5}}
                                variant="outlined"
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

        </>
    )
}