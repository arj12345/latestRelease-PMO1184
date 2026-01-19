import { BodyCell, Filter, HeadCell, Order, OriginTable, Row, TableResponsiveProps } from "@d604/origin-ui";
import {Typography, useTheme} from "@mui/material";
import axios from "axios";
import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ErsDetails, SignatureWithOQESAndFiller } from "../../../../model";
import { getAllCPJSignatures } from "../../../../redux/actions";
import { selectCPJSignatures, selectErsDetails } from "../../../../redux/selectors";
import { DispatchType, RootState } from "../../../../redux/store";
import getProcessType from "../../../../utils/ers";
import { isStructural } from "../../../../utils/processTypeChecks";
import { OqesCPJCard } from "./OqesCPJCard";
import { OqesStructuralCard } from "./OqesStructuralCard";
import { SignatureContentProps } from "./SignatureContentProps";
import { TableDataSignaturesAdapter } from "./TableDataAdapter";
import { TableStructuralDataAdapter } from "./TableStructuralDataAdapter";


const COLUMN_ITEMS: (x?: boolean) => HeadCell[] = ((isResponsive?: boolean) => [
    { id: 'actions', label: '', variant: "action", isHidable: false },
    { id: 'signee', label: 'Signee', variant: "data", width: "8rem" },
    { id: 'routing', label: 'Routing', variant: "data", width: "8rem" },
    { id: 'type', label: 'Type', variant: "data", width: "8rem" },
    { id: 'date', label: 'Date', variant: "data", width: "8rem", order: "asc" },
    { id: 'comment', label: 'Comment', variant: "data", width: "8rem" },
])

export function SignaturesContent({ isResponsive, xref, xrefSequence }: SignatureContentProps) {

    const theme = useTheme()

    const isDark = theme.palette.mode === 'dark'

    const dispatch: DispatchType = useDispatch();
    const cancelTokenSource = axios.CancelToken.source();

    const ersDetailsResponse = useSelector((state: RootState) => selectErsDetails(state, xref || ''));
    const ersDetails = ersDetailsResponse?.data as ErsDetails;

    const signaturesResponse = useSelector((state: RootState) => selectCPJSignatures(state, xref));
    const allSignatures = (signaturesResponse?.data as SignatureWithOQESAndFiller[]) || [];
    const seqSignatures = allSignatures.filter((sig) => sig?.signature?.xrefSeq === xrefSequence)
    console.log("TESTING SIGS", seqSignatures)

    const processType = getProcessType(ersDetails)
    const [rows, setRows] = useState<Row[]>(
        isStructural(processType) ? SignaturesStructuralData(ersDetails, isDark, isResponsive) : SignaturesData(seqSignatures, isDark, isResponsive))

    const [columns, setColumns] = useState(COLUMN_ITEMS(isResponsive));
    const [sortedTableData, setSortedTableData] = useState(rows)
    const [overridingRowMap2, setOverridingRowMap2] = useState({});
    const [variant, setVariant] = React.useState('1');


    function uniqueRowKeyMapper(datum: Row): string {

        return datum.signatureId.value
        // return isStructural(processType) ? datum.signee.value : datum.signatureId.value
    }

    useEffect(() => {
        dispatch(getAllCPJSignatures({ forceRefresh: false, cancelTokenSource: null }, xref, xrefSequence))
        setRows(isStructural(processType) ? SignaturesStructuralData(ersDetails, isDark, isResponsive) : SignaturesData(seqSignatures, isDark, isResponsive))
    }, [xref, xrefSequence, isDark])

    // useEffect(() => {
    //     setRows(isStructural(processType) ? SignaturesStructuralData(ersDetails, isDark, isResponsive) : SignaturesData(seqSignatures, isDark, isResponsive))
    // }, [isDark])

    const getResponsiveExpandedContent: (row: Row) => JSX.Element = ((row: Row) => {

        if (isStructural(processType)) {//Structural XREF OQEs display
            return <OqesStructuralCard row={row} processType={processType} />
        }
        else {  //OQEs display card for all CPJ types

            const signatures = seqSignatures.filter(s => s?.signature?.id === parseInt(row?.signatureId?.value))

            if(signatures[0]?.signature){
                return <OqesCPJCard
                    signature={signatures[0]?.signature}
                    oqesCollection={signatures[0]?.oqesCollection}
                    processType={processType}
                />
            }
            return <></>
        }
    })

    return (
        <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ height: '1.5rem' }} />
            {variant === "1" && <>
                <Typography
                    variant={"h6"}
                >
                    {processType} Signatures ({rows.length})
                </Typography>
                    <OriginTable
                        id={"1"}
                        responsiveProps={{
                        ...getResponsiveProps(isResponsive),
                        tableRowExpandedContent: getResponsiveExpandedContent
                    }}
                        paginationProps={{
                        rowsPerPage: 15,
                        rowsPerPageOptions: [5, 10, 15, 20, 30, 50],
                    }}
                        dataTitle={"Signatures"}
                        columns={columns}
                        searchFilters
                        setColumns={setColumns}
                        rows={rows}
                        setSortedTableData={setSortedTableData}
                        uniqueKeyMapper={uniqueRowKeyMapper}
                        />
            </>
            }
        </div>
    )
}

const getResponsiveProps: (isResponsive?: boolean) => TableResponsiveProps = ((isResponsive) => {
    return {
        isEnabled: isResponsive,
        tableFilterCategories:
            [
                COLUMN_ITEMS(true)[2], //routing
                COLUMN_ITEMS(true)[3], //type
                COLUMN_ITEMS(true)[4], //date
            ]
    }
})

function descendingComparator<T extends { [key in keyof T]: BodyCell }>(a: T, b: T, orderBy: keyof T) {
    if (b[orderBy].value < a[orderBy].value) {
        return -1;
    }
    if (b[orderBy].value > a[orderBy].value) {
        return 1;
    }
    return 0;
}

function getComparator<Key extends keyof any>(
    order: Order,
    orderBy: Key,
): (
    a: { [key in Key]: BodyCell },
    b: { [key in Key]: BodyCell },
) => number {
    return order === 'desc'
        ? (a, b) => descendingComparator(a, b, orderBy)
        : (a, b) => -descendingComparator(a, b, orderBy);
}

//Don't pay attention to the isResponsive and clickable props, it's only for the demo app to reuse this code
const SignaturesData: (signaturesResponse: SignatureWithOQESAndFiller[], isDark: boolean, isResponsive?: boolean, clickable?: boolean) => Row[] =
    ((signaturesResponse: SignatureWithOQESAndFiller[], isDark: boolean, isResponsive?: boolean, clickable?: boolean) => TableDataSignaturesAdapter(
        signaturesResponse,
        isDark,
        isResponsive,
        clickable,

    )
    )

const SignaturesStructuralData: (ersDetails: ErsDetails, isDark: boolean, isResponsive?: boolean, clickable?: boolean) => Row[] =
    ((ersDetails: ErsDetails, isDark: boolean, isResponsive?: boolean, clickable?: boolean) => TableStructuralDataAdapter(
        ersDetails,
        isDark,
        isResponsive,
        clickable,

    )
    )