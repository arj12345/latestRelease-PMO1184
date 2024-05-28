import { BodyCell, Filter, HeadCell, Order, OriginTable, Row, TableResponsiveProps } from "@d604/origin-ui";
import { Typography } from "@mui/material";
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
    { id: 'actions', label: 'LOL', variant: "action", isHidable: false },
    { id: 'signee', label: 'Signee', variant: "data", width: "8rem" },
    { id: 'routing', label: 'Routing', variant: "data", width: "8rem" },
    { id: 'type', label: 'Type', variant: "data", width: "8rem" },
    { id: 'date', label: 'Date', variant: "data", width: "8rem" },
    { id: 'comment', label: 'Comment', variant: "data", width: "8rem" },
])

export function SignaturesContent({ isResponsive, xref, xrefSequence }: SignatureContentProps) {

    const dispatch: DispatchType = useDispatch();
    const cancelTokenSource = axios.CancelToken.source();

    const ersDetailsResponse = useSelector((state: RootState) => selectErsDetails(state, xref || ''));
    const ersDetails = ersDetailsResponse?.data as ErsDetails;

    // const userInfo = useSelector((state: RootState) => selectMyInfo(state))?.data
    const signaturesResponse = useSelector((state: RootState) => selectCPJSignatures(state, xref, xrefSequence));
    const allSignatures = (signaturesResponse?.data as SignatureWithOQESAndFiller[]) || [];

    const processType = getProcessType(ersDetails)
    const [rows, setRows] = useState<Row[]>(
        isStructural(processType) ? SignaturesStructuralData(ersDetails, isResponsive) : SignaturesData(allSignatures, isResponsive))

    const [columns, setColumns] = useState(COLUMN_ITEMS(isResponsive));
    const [sortedTableData, setSortedTableData] = useState(rows)
    const [selectedRows, setSelectedRows] = useState({});
    const [selectedRows3, setSelectedRowMap3] = useState({});
    const [selectedRows2, setSelectedRowMap2] = useState({});
    const [overridingRowMap2, setOverridingRowMap2] = useState({});
    const [variant, setVariant] = React.useState('1');


    function uniqueRowKeyMapper(datum: Row): string {
        return datum.signatureId.value
    }

    useEffect(() => {
        //Load Signatures Data
        dispatch(getAllCPJSignatures({ forceRefresh: false, cancelTokenSource: null }, xref, xrefSequence))

    }, [xref, xrefSequence])

    useEffect(() => {
        console.log(sortedTableData, "Sorted table data")
    }, [sortedTableData])

    useEffect(() => {

        const dataBeingOverridden = true

        if (dataBeingOverridden) {

            const updatedOverrideMap2 = {};
            // rows.forEach((row: Row) => updatedOverrideMap2[row.badge.value] = true);

            setOverridingRowMap2(updatedOverrideMap2);

        } else {
            setOverridingRowMap2({});
        }
    }, []);

    useEffect(() => {
        console.log(selectedRows2)
    }, [selectedRows2])

    useEffect(() => {
        console.log(selectedRows3)
    }, [selectedRows3])

    useEffect(() => {
        console.log(selectedRows)
    }, [selectedRows])

    const getResponsiveExpandedContent: (row: Row) => JSX.Element = ((row: Row) => {

        if (isStructural(processType)) {//Structural XREF OQEs display
            return <OqesStructuralCard row={row} processType={processType} />
        }
        else {  //OQEs display card for all CPJ types
            const signatures = allSignatures.filter(s => s?.signature?.id === parseInt(row?.signatureId?.value))
            return <OqesCPJCard
                signature={signatures[0].signature}
                oqesCollection={signatures[0].oqesCollection}
                processType={processType}
            />
        }
    })

    function handleOnSort(sortedTableData: Row[], setSortedTableData: Dispatch<SetStateAction<Row[]>>, order: Order, orderBy: string | number) {
        console.log("handleOnSort")
        setSortedTableData(sortedTableData.slice().sort(getComparator(order, orderBy)))
    }

    function handleOnFilter(setTableData: Dispatch<SetStateAction<Row[]>>, filters: Filter[], filterPreview?: Filter) {
        console.log("handleOnFilter")
        const allTableFilters = filterPreview ? [...filters, filterPreview] : [...filters];

        if (allTableFilters.length === 0) {
            setTableData(rows)
            return
        }

        let data: Row[] = rows
        let filteredData: Row[] = []
        allTableFilters.map((filter: Filter) => {
            filteredData = data.filter((datum: Row) => datum[filter.column.id]?.value.toLowerCase().includes(filter.value?.toLowerCase() as string))
            data = filteredData
        })
        setTableData(filteredData)
    }

    function handleOnPagination(sortedTableData: Row[], setDataOnPage: Dispatch<SetStateAction<Row[]>>, page: number, rowsPerPage: number) {
        console.log("handleOnPagination")
        const dataStartIndex = page * rowsPerPage;
        const dataEndIndex = (page + 1) * rowsPerPage;

        const dataOnPage = sortedTableData.slice(dataStartIndex, dataEndIndex);

        setDataOnPage(dataOnPage);
    }
    return (
        <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ height: '1.5rem' }} />
            {variant === "1" && <>
                <Typography
                    // marginTop={".5rem"}
                    variant={"h6"}
                // color={"secondary"}
                >
                    {/* {processType} Signatures ({isStructural(processType) ? rows.length : allSignatures?.length}) */}
                    {processType} Signatures ({rows.length})
                </Typography>
                <OriginTable
                    id={"1"}
                    responsiveProps={{
                        ...getResponsiveProps(isResponsive),
                        tableRowExpandedContent: getResponsiveExpandedContent
                    }}
                    dataTitle={"Signatures"}
                    columns={columns}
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
const SignaturesData: (signaturesResponse: SignatureWithOQESAndFiller[], isResponsive?: boolean, clickable?: boolean) => Row[] =
    ((signaturesResponse: SignatureWithOQESAndFiller[], isResponsive?: boolean, clickable?: boolean) => TableDataSignaturesAdapter(
        signaturesResponse,
        isResponsive,
        clickable
    )
    )

const SignaturesStructuralData: (ersDetails: ErsDetails, isResponsive?: boolean, clickable?: boolean) => Row[] =
    ((ersDetails: ErsDetails, isResponsive?: boolean, clickable?: boolean) => TableStructuralDataAdapter(
        ersDetails,
        isResponsive,
        clickable
    )
    )