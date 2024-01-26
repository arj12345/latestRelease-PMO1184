import React from "react";
import {PageHeader} from "../components/header/PageHeader";
import {Labels} from "../constants/Strings";
import { DispatchType } from "../redux/store";
import { useDispatch } from "react-redux";
import { loadAllErsRelatedData } from "../redux/actions";
import { useParams } from "react-router";

export default function ViewErsRecordPage() {
    const dispatch: DispatchType = useDispatch();

    let { xref } = useParams();


    React.useEffect(()=>{
        dispatch(loadAllErsRelatedData({cancelTokenSource:null}, xref||''))
    },[])

    return (
        <>
            <PageHeader title={Labels.VIEW_ERS_RECORD_TITLE}/>
        </>
    );
}