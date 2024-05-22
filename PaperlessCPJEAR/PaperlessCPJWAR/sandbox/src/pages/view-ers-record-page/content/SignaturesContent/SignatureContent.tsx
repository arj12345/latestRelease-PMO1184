import { BodyCell, Filter, HeadCell, Operation, Order, OriginTable, Row, TableResponsiveProps } from "@d604/origin-ui";
import { Edit, Support } from "@mui/icons-material";
import { Button, FormControl, InputLabel, MenuItem, Select, SelectChangeEvent, Typography } from "@mui/material";
import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
// import {Logo, TableDetailsDrawerPinnedDrawer} from "../../../../../src";
// import {TablesContentProps} from "./TablesContentProps";
// import {TableDataAdapter} from "./adapter/TableDataAdapter";
import { Stack } from "@mui/system";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { SignatureWithOQESAndFiller } from "../../../../model";
import { getAllCPJSignatures } from "../../../../redux/actions";
import { selectCPJSignatures } from "../../../../redux/selectors";
import { DispatchType, RootState } from "../../../../redux/store";
import { SignatureContentProps } from "./SignatureContentProps";
import { TableDataSignaturesAdapter } from "./TableDataAdapter";
// import {AppContext} from "../../../utils/LayoutWrapper";
// import {Ids} from "../../../utils/Ids";
// import {AlertStyled} from "src/pages/helper/StyledComponents";
// import {getHomeUrl} from "../../../utils/Urls";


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

    const signaturesResponse = useSelector((state: RootState) => selectCPJSignatures(state, xref, xrefSequence));

    const allSignatures = (signaturesResponse?.data as SignatureWithOQESAndFiller[]) || [];


    // const userData = useSelector((state: RootState) => selectUserProfileRequest(state, badge))?.data;


    //IGNORE THIS PROP, ITS ONLY FOR THE DEMO APP TO REUSE CODE AND SWITCH TO RESPONSIVE
    // const {isResponsive} = props

    // const {setRightDrawerPinned, rightDrawerPinned} = useContext(AppContext)

    const [rows, setRows] = useState<Row[]>(SignaturesData(allSignatures, isResponsive))
    //I don't want the Badge column if on the Responsive Tables Tab
    const [columns, setColumns] = useState(COLUMN_ITEMS(isResponsive));
    const [columns2, setColumns2] = useState(COLUMN_ITEMS(isResponsive));
    const [columns3, setColumns3] = useState(COLUMN_ITEMS(isResponsive));
    const [columns4, setColumns4] = useState(COLUMN_ITEMS(isResponsive));
    const [columns5, setColumns5] = useState(COLUMN_ITEMS(isResponsive));
    const [columns6, setColumns6] = useState(COLUMN_ITEMS(isResponsive));
    const [columns7, setColumns7] = useState(COLUMN_ITEMS(isResponsive));
    const [columns8, setColumns8] = useState(COLUMN_ITEMS(isResponsive));
    const [columns9, setColumns9] = useState(COLUMN_ITEMS(isResponsive));
    const [columns10, setColumns10] = useState(COLUMN_ITEMS(isResponsive));
    const [columns11, setColumns11] = useState(COLUMN_ITEMS(isResponsive));
    const [columns12, setColumns12] = useState(COLUMN_ITEMS(isResponsive));
    const [columns13, setColumns13] = useState(COLUMN_ITEMS(isResponsive));
    const [columns14, setColumns14] = useState(COLUMN_ITEMS(isResponsive));
    const [columns15, setColumns15] = useState(COLUMN_ITEMS(isResponsive));
    const [columns16, setColumns16] = useState(COLUMN_ITEMS(isResponsive));
    const [sortedTableData, setSortedTableData] = useState(rows)
    const [selectedRows, setSelectedRows] = useState({});
    const [selectedRows3, setSelectedRowMap3] = useState({});
    const [selectedRows2, setSelectedRowMap2] = useState({});
    const [overridingRowMap2, setOverridingRowMap2] = useState({});
    const [variant, setVariant] = React.useState('1');

    const handleChange = (event: SelectChangeEvent) => {
        setVariant(event.target.value as string);
    };

    // function handleDetailsDrawerOnPin(drawerPinned: TableDetailsDrawerPinnedDrawer) {
    //     localStorage.setItem(Ids.DETAILS_DRAWER_PINNED, JSON.stringify(drawerPinned));
    //     setRightDrawerPinned(drawerPinned)
    // }

    function uniqueRowKeyMapper(datum: Row): string {
        // debugger
        return datum.signee.value;
    }

    useEffect(() => {
        //Load Signatures Data
        dispatch(getAllCPJSignatures({ forceRefresh: false, cancelTokenSource: null }, xref, xrefSequence))

    }, [xref, xrefSequence])

    useEffect(() => {
        console.log(sortedTableData, "Sorted table data")
    }, [sortedTableData])

    function filterOptionsMapper(key: string): string[] {
        console.log("filterOptionsMapper")
        let options: string[] = []

        rows.map((row: Row) => Object.entries(row).forEach(([id, cell]) => {
            if (id === key) {
                options.push(cell.value)
            }
        }))

        // Removes duplicates
        return [...new Set(options)]
    }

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
            <FormControl fullWidth>
                <InputLabel>Variant</InputLabel>
                {isResponsive ?
                    <Select
                        value={variant}
                        label="Variant"
                        onChange={handleChange}
                    >
                        <MenuItem value={'1'}>Default</MenuItem>
                        <MenuItem value={'2'}>Default w/ more filter categories</MenuItem>
                        <MenuItem value={'3'}>Default w/ 3 filter categories</MenuItem>
                        <MenuItem value={'4'}>Default w/ Expanded Row feature enabled</MenuItem>
                        <MenuItem value={'5'}>Default properties w/ custom rendering functions</MenuItem>
                        <MenuItem value={'6'}>Row onClick Enabled (check console log)</MenuItem>
                        <MenuItem value={'6.5'}>Row path Enabled for rowclick navigation</MenuItem>
                        <MenuItem value={'7'}>Custom table pagination props</MenuItem>
                        <MenuItem value={'8'}>Operation added to toolbar (check console log for onClick)</MenuItem>
                        <MenuItem value={'9'}>Multi group operations added to toolbar</MenuItem>
                        <MenuItem value={'10'}>Empty with no scroll-to-top function</MenuItem>
                        <MenuItem value={'11'}>Empty with scroll-to-top function passed in</MenuItem>
                        <MenuItem value={'12'}>Loading</MenuItem>
                        <MenuItem value={'13'}>Selection enabled (check console log for onClick)</MenuItem>
                        <MenuItem value={'14'}>Selection enabled with multi group buttons</MenuItem>
                        <MenuItem value={'15'}>Selection enabled with all rows being overridden</MenuItem>
                        <MenuItem value={'16'}>Default w/ More Menu Enabled (check console for more menu
                            onClick)</MenuItem>
                        <MenuItem value={'17'}>Default w/ Detail Drawer (& pinning feature) & More Menu
                            Enabled</MenuItem>
                    </Select>
                    :
                    <Select
                        value={variant}
                        label="Variant"
                        onChange={handleChange}
                    >
                        <MenuItem value={'1'}>Default</MenuItem>
                        <MenuItem value={'2'}>Default w/ searchFilters searchbar enabled</MenuItem>
                        <MenuItem value={'3'}>Default properties w/ custom rendering functions</MenuItem>
                        <MenuItem value={'4'}>Row onClick Enabled (check console log)</MenuItem>
                        <MenuItem value={'4.5'}>Row path Enabled for rowclick navigation</MenuItem>
                        <MenuItem value={'5'}>Preferences handler enabled</MenuItem>
                        <MenuItem value={'6'}>Custom table pagination props</MenuItem>
                        <MenuItem value={'7'}>Operation added to toolbar (check console log for onClick)</MenuItem>
                        <MenuItem value={'8'}>Multi group operations added to toolbar</MenuItem>
                        <MenuItem value={'9'}>Empty with no scroll-to-top function</MenuItem>
                        <MenuItem value={'10'}>Empty with scroll-to-top function passed in</MenuItem>
                        <MenuItem value={'11'}>Loading</MenuItem>
                        <MenuItem value={'12'}>Selection enabled (check console log for onClick)</MenuItem>
                        <MenuItem value={'13'}>Selection enabled with multi group buttons</MenuItem>
                        <MenuItem value={'14'}>Selection enabled with all rows being overridden</MenuItem>
                        <MenuItem value={'15'}>Selection enabled with standard variant toolbar</MenuItem>
                        <MenuItem value={'16'}>Default w/ More Menu Enabled (check console for more menu
                            onClick)</MenuItem>
                        <MenuItem value={'17'}>Default w/ Detail Drawer (& pinning feature) & More Menu
                            Enabled</MenuItem>
                    </Select>
                }
            </FormControl>
            <div style={{ height: '1.5rem' }} />
            {variant === "1" && <>

                <OriginTable
                    id={"1"}
                    responsiveProps={{ isEnabled: isResponsive }}
                    // responsiveProps={{
                    //     ...getResponsiveProps(isResponsive),
                    //     tableRowExpandedContent: getResponsiveExpandedContent
                    // }}
                    dataTitle={"Employees"}
                    columns={columns}
                    setColumns={setColumns}
                    rows={rows}
                    setSortedTableData={setSortedTableData}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                />
            </>
            }
            {isResponsive && variant === '2' && <>
                <OriginTable
                    id={"2"}
                    responsiveProps={{ isEnabled: true, tableFilterCategories: columns }}
                    dataTitle={"Employees"}
                    columns={columns2}
                    searchFilters
                    setColumns={setColumns2}
                    rows={rows}
                    setSortedTableData={setSortedTableData}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                />
            </>
            }
            {isResponsive && variant === '3' && <>
                <OriginTable
                    id={"3"}
                    responsiveProps={{ ...getResponsiveProps(isResponsive) }}
                    dataTitle={"Employees"}
                    columns={columns2}
                    searchFilters
                    setColumns={setColumns2}
                    rows={rows}
                    setSortedTableData={setSortedTableData}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                />
            </>
            }
            {isResponsive && variant === '4' ? <>
                <OriginTable
                    id={"2"}
                    responsiveProps={{
                        ...getResponsiveProps(isResponsive),
                        tableRowExpandedContent: getResponsiveExpandedContent
                    }}
                    dataTitle={"Employees"}
                    columns={columns2}
                    searchFilters
                    setColumns={setColumns2}
                    rows={rows}
                    setSortedTableData={setSortedTableData}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                />
            </>
                :
                !isResponsive && variant === '2' && <>
                    <OriginTable
                        id={"2"}
                        dataTitle={"Employees"}
                        columns={columns2}
                        searchFilters
                        setColumns={setColumns2}
                        rows={rows}
                        setSortedTableData={setSortedTableData}
                        uniqueKeyMapper={uniqueRowKeyMapper}
                    />
                </>
            }
            {((!isResponsive && variant === '3') || (isResponsive && variant === '5')) && <>
                <OriginTable
                    id={"3"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    dataTitle={"Employees"}
                    columns={columns3}
                    rows={rows}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                    customRenderingProps={{
                        onPagination: handleOnPagination,
                        onFilter: handleOnFilter,
                        onSort: handleOnSort,
                        filterOptionsMapper
                    }}
                    setColumns={setColumns3}
                />
            </>
            }
            {!isResponsive && variant === '5' &&
                <OriginTable
                    id={"5"}
                    setColumns={setColumns5}
                    dataTitle={"Employees"}
                    columns={columns5}
                    rows={rows}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                    preferencesProps={{
                        isEnabled: true,
                        onResetToDefault: () => console.log("preferences button works!")
                    }}
                />

            }
            {((!isResponsive && variant === '6') || (isResponsive && variant === '7')) && <>
                <OriginTable
                    id={"6"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    setColumns={setColumns6}
                    dataTitle={"Employees"}
                    columns={columns6}
                    rows={rows}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                    paginationProps={{
                        rowsPerPage: 3, rowsPerPageOptions: [1, 2, 3, 4, 5],
                    }}
                />
            </>
            }
            {((!isResponsive && variant === '7') || (isResponsive && variant === '8')) &&
                <OriginTable
                    id={"7"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    setColumns={setColumns7}
                    dataTitle={"Employees"}
                    columns={columns7}
                    rows={rows}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                    toolbarOperationGroups={new Map([["idk7", [{
                        SvgIcon: <Edit />,
                        title: "Edit9",
                        onClick: () => (console.log("selecting button works!"))
                    }]]])}
                />}
            {((!isResponsive && variant === '8') || (isResponsive && variant === '9')) &&
                <OriginTable
                    id={"8"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    setColumns={setColumns8}
                    dataTitle={"Employees"}
                    columns={columns8}
                    rows={rows}
                    toolbarOperationGroups={buttonOperations3}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                />}
            {((!isResponsive && variant === '9') || (isResponsive && variant === '10')) &&
                <OriginTable
                    id={"9"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    setColumns={setColumns9}
                    dataTitle={"Employees"}
                    columns={columns9}
                    rows={[]}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                />}
            {((!isResponsive && variant === '10') || (isResponsive && variant === '11')) &&
                <OriginTable
                    id={"10"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    setColumns={setColumns10}
                    dataTitle={"Employees"}
                    columns={columns10}
                    rows={[]}
                    scrollToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                />}
            {((!isResponsive && variant === '11') || (isResponsive && variant === '12')) &&
                <OriginTable
                    id={"11"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    setColumns={setColumns11}
                    dataTitle={"Employees"}
                    columns={columns11}
                    rows={[]}
                    loading
                    uniqueKeyMapper={uniqueRowKeyMapper}
                />}
            {((!isResponsive && variant === '12') || (isResponsive && variant === '13')) &&
                <OriginTable
                    id={"12"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    setColumns={setColumns12}
                    dataTitle={"Employees"}
                    columns={columns12}
                    rows={rows}
                    loading={false}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                    selectionProps={{
                        isEnabled: true,
                        operationGroups: new Map([["idkd", [{
                            SvgIcon: <Edit />,
                            title: "Edit",
                            onClick: () => (console.log("selecting button works!"))
                        }]]])
                    }}
                />}
            {((!isResponsive && variant === '13') || (isResponsive && variant === '14')) &&
                <OriginTable
                    id={"13"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    setColumns={setColumns13}
                    dataTitle={"Employees"}
                    columns={columns13}
                    rows={rows}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                    selectionProps={{
                        isEnabled: true,
                        operationGroups: buttonOperations3
                    }}
                />}
            {((!isResponsive && variant === '14') || (isResponsive && variant === '15')) &&
                <OriginTable
                    id={"14"}
                    responsiveProps={getResponsiveProps(isResponsive)}
                    setColumns={setColumns14}
                    dataTitle={"Employees"}
                    columns={columns14}
                    rows={rows}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                    selectionProps={{
                        isEnabled: true,
                        rowsOverridden: overridingRowMap2,
                        operationGroups: new Map([["idks", [{
                            SvgIcon: <Edit />,
                            title: "Edit",
                            onClick: () => (console.log("selecting button works!"))
                        }]]])
                    }}
                />
            }
            {!isResponsive && variant === '15' &&
                <OriginTable
                    id={"15"}
                    setColumns={setColumns15}
                    dataTitle={"Employees"}
                    columns={columns15}
                    rows={rows}
                    uniqueKeyMapper={uniqueRowKeyMapper}
                    selectionProps={{
                        isEnabled: true,
                        variant: 'standard',
                        operationGroups: new Map([["idks", [{
                            SvgIcon: <Edit />,
                            title: "Edit",
                            onClick: () => (console.log("selecting button works!"))
                        }]]])
                    }}
                />

            }
            {variant === '16' && <OriginTable
                id={"15"}
                responsiveProps={getResponsiveProps(isResponsive)}
                dataTitle={"Employees"}
                columns={columns15}
                rows={rows}
                uniqueKeyMapper={uniqueRowKeyMapper}
                setColumns={setColumns15}
                moreMenuProps={{
                    isEnabled: true,
                    // operations: (row: Row) => moreMenuOperations
                }}
            />}
            {variant === '17' && <OriginTable
                id={"16"}
                responsiveProps={getResponsiveProps(isResponsive)}
                dataTitle={"Employees"}
                columns={columns16}
                rows={rows}
                uniqueKeyMapper={uniqueRowKeyMapper}
                setColumns={setColumns16}
                moreMenuProps={{
                    isEnabled: true,
                    // operations: (row: Row) => moreMenuOperations
                }}
            />}
        </div>
    )
}

const getResponsiveExpandedContent: (row: Row) => JSX.Element = ((row: Row) => {
    return <>
        <Typography>
            This is sample content.
            <br />
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore
            magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
            commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur.
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
            laborum.
        </Typography>
        <Stack direction={'row'} spacing={1}>
            <Button variant={'outlined'}>primary</Button>
            <Button variant={'outlined'}>primary</Button>
        </Stack>
    </>
})

const getResponsiveProps: (isResponsive?: boolean) => TableResponsiveProps = ((isResponsive) => {
    return {
        isEnabled: isResponsive,
        tableFilterCategories:
            [
                COLUMN_ITEMS(true)[4],
                COLUMN_ITEMS(true)[5],
                COLUMN_ITEMS(true)[6],
            ]
    }
})

const buttonOperations3: Map<string, Operation[]> = (() => {
    return new Map(
        [["no", [
            {
                SvgIcon: <Support />,
                title: "Edit2",
                onClick: () => (console.log("selecting button works!"))
            }, {
                SvgIcon: <Edit />,
                title: "Edit",
                disabled: true,
                onClick: () => (console.log("selecting button works!"))
            }
        ]],
        ["ok", [
            {
                SvgIcon: <Support />,
                title: "Edit3",
                onClick: () => (console.log("selecting button works!"))
            }, {
                SvgIcon: <Edit />,
                title: "Edit4",
                onClick: () => (console.log("selecting button works!"))
            }, {
                SvgIcon: <Edit />,
                title: "Edit5",
                onClick: () => (console.log("selecting button works!"))
            }
        ]],
        ["yes", [
            {
                SvgIcon: <Edit />,
                title: "Edit6",
                onClick: () => (console.log("selecting button works!"))
            }, {
                SvgIcon: <Support />,
                title: "Edit7",
                onClick: () => (console.log("selecting button works!"))
            }
        ]],]
    )
})()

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