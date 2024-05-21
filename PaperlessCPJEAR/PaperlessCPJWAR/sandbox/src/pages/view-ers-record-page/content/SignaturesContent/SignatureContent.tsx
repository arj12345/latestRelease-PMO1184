import React, {Dispatch, ReactElement, SetStateAction, useContext, useEffect, useState} from "react";
import {Button, FormControl, InputLabel, MenuItem, Select, SelectChangeEvent, Typography} from "@mui/material";
import {Edit, FileDownloadOutlined, OpenInNewOutlined, Person, Support} from "@mui/icons-material";
import {BodyCell, Filter, HeadCell, Operation, Order, OriginTable, Row, TableResponsiveProps} from "@d604/origin-ui";
// import {Logo, TableDetailsDrawerPinnedDrawer} from "../../../../../src";
// import {TablesContentProps} from "./TablesContentProps";
// import {TableDataAdapter} from "./adapter/TableDataAdapter";
import {Stack} from "@mui/system";
import { SignatureContentProps } from "./SignatureContentProps";
import { TableDataAdapter } from "./TableDataAdapter";
// import {AppContext} from "../../../utils/LayoutWrapper";
// import {Ids} from "../../../utils/Ids";
// import {AlertStyled} from "src/pages/helper/StyledComponents";
// import {getHomeUrl} from "../../../utils/Urls";


const COLUMN_ITEMS: (x?: boolean) => HeadCell[] = ((isResponsive?: boolean) => [
    {id: 'actions', label: 'LOL', variant: "action", isHidable: false},
    {id: 'name', label: 'Name', variant: "data", width: "8rem"},
    {id: 'badge', label: 'Badge', variant: "data", align: 'right', isHidden: isResponsive},
    {id: 'email', label: 'Email', variant: "data", width: "16rem"},
    {id: 'lastLogin', label: 'Last Login', variant: "data", width: "12rem", isComboBox: false},
    {id: 'department', label: 'Department', variant: "data", align: 'right'},
    {id: 'status', label: 'Status', variant: "status"},
    {id: 'clearance', label: 'Security Clearance', variant: "data"},
    {id: 'yearsEmployed', label: 'Years Employed', variant: "data", align: 'right'},
])

export function SignaturesContent(props: SignatureContentProps) {

    //IGNORE THIS PROP, ITS ONLY FOR THE DEMO APP TO REUSE CODE AND SWITCH TO RESPONSIVE
    const {isResponsive} = props

    // const {setRightDrawerPinned, rightDrawerPinned} = useContext(AppContext)

    const [rows, setRows] = useState<Row[]>(EmployeeData(isResponsive))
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
        return datum.badge.value;
    }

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
        <div style={{display: "flex", flexDirection: "column"}}>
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
            <div style={{height: '1.5rem'}}/>
            {variant === "1" && <>

                <OriginTable
                    id={"1"}
                    responsiveProps={{isEnabled: isResponsive}}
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
                    responsiveProps={{isEnabled: true, tableFilterCategories: columns}}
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
                    responsiveProps={{...getResponsiveProps(isResponsive)}}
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
            {((!isResponsive && variant === '4') || (isResponsive && variant === '6')) &&
            <OriginTable
                id={"4"}
                responsiveProps={getResponsiveProps(isResponsive)}
                setColumns={setColumns4}
                dataTitle={"Employees"}
                columns={columns4}
                rows={EmployeeData(isResponsive, true)}
                uniqueKeyMapper={uniqueRowKeyMapper}
                onRowClick={(row: Row) => console.log("Row clicked!")}
            />
            }
            {((!isResponsive && variant === '4.5') || (isResponsive && variant === '6.5')) &&
            <OriginTable
                id={"4.5"}
                responsiveProps={getResponsiveProps(isResponsive)}
                setColumns={setColumns4}
                dataTitle={"Employees"}
                columns={columns4}
                rows={EmployeeData(isResponsive, true)}
                uniqueKeyMapper={uniqueRowKeyMapper}
                // path={(row: Row) => getHomeUrl()}
            />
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
                    SvgIcon: <Edit/>,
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
                scrollToTop={() => window.scrollTo({top: 0, behavior: 'smooth'})}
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
                        SvgIcon: <Edit/>,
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
                        SvgIcon: <Edit/>,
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
                        SvgIcon: <Edit/>,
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
                detailDrawerProps={{
                    isEnabled: true,
                    // Should be column name
                    SvgIcon: <Person sx={{fontSize: "2.5rem", color: 'info.main'}}/>,
                    title: "Name",
                    subTitle: ((row: Row) => row?.name.value),
                    // pinable: {
                    //     isPinned: rightDrawerPinned?.isPinned,
                    //     onPin: handleDetailsDrawerOnPin,
                    //     currentRowId: rightDrawerPinned?.currentRowId
                    // },
                }}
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
            <br/>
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

// const moreMenuOperations: Map<string, Array<Omit<Operation, keyof Logo> & {
//     SvgIcon?: ReactElement<any, any>;
// }>> = (() => {
//     return new Map(
//         [["no", [
//             {
//                 title: "View",
//                 onClick: () => (console.log("selecting button works!"))
//             },
//             {
//                 title: "Edit...",
//                 isDisabled: true,
//                 onClick: () => (console.log("selecting button works!"))
//             },
//             {
//                 title: "Delete",
//                 onClick: () => (console.log("selecting button works!"))
//             }
//         ]],
//             ["ok", [
//                 {
//                     title: "Verify",
//                     onClick: () => (console.log("selecting button works!"))
//                 },
//                 {
//                     title: "Release",
//                     onClick: () => (console.log("selecting button works!"))
//                 }
//             ]],
//             ["yes", [
//                 {
//                     SvgIcon: <FileDownloadOutlined/>,
//                     title: "View Summary",
//                     onClick: () => (console.log("selecting button works!"))
//                 }, {
//                     SvgIcon: <OpenInNewOutlined/>,
//                     title: "View Report",
//                     onClick: () => (console.log("selecting button works!"))
//                 }
//             ]],]
//     )
// })()

const buttonOperations3: Map<string, Operation[]> = (() => {
    return new Map(
        [["no", [
            {
                SvgIcon: <Support/>,
                title: "Edit2",
                onClick: () => (console.log("selecting button works!"))
            }, {
                SvgIcon: <Edit/>,
                title: "Edit",
                disabled: true,
                onClick: () => (console.log("selecting button works!"))
            }
        ]],
            ["ok", [
                {
                    SvgIcon: <Support/>,
                    title: "Edit3",
                    onClick: () => (console.log("selecting button works!"))
                }, {
                    SvgIcon: <Edit/>,
                    title: "Edit4",
                    onClick: () => (console.log("selecting button works!"))
                }, {
                    SvgIcon: <Edit/>,
                    title: "Edit5",
                    onClick: () => (console.log("selecting button works!"))
                }
            ]],
            ["yes", [
                {
                    SvgIcon: <Edit/>,
                    title: "Edit6",
                    onClick: () => (console.log("selecting button works!"))
                }, {
                    SvgIcon: <Support/>,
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
const EmployeeData: (isResponsive?: boolean, clickable?: boolean) => Row[] =
    ((isResponsive?: boolean, clickable?: boolean) => TableDataAdapter({
                "employees": [
                    {
                        "name": "Sheree Shepard",
                        "badge": 151139,
                        "email": "shereeshepard@ecolight.com",
                        "department": 121,
                        "status": "Offline",
                        "lastLogin": "30-05-2015 09:20:21 EST",
                        "clearance": true,
                        "yearsEmployed": 22
                    },
                    {
                        "name": "Cash Wheeler",
                        "badge": 154485,
                        "email": "cashwheeler@ecolight.com",
                        "department": 805,
                        "status": "Busy",
                        "lastLogin": "12-12-2020 04:46:45 EST",
                        "clearance": false,
                        "yearsEmployed": 17
                    },
                    {
                        "name": "Salinas Russell",
                        "badge": 151198,
                        "email": "salinasrussell@ecolight.com",
                        "department": 421,
                        "status": "Online",
                        "lastLogin": "11-07-2016 05:23:18 EST",
                        "clearance": false,
                        "yearsEmployed": 30
                    },
                    {
                        "name": "Francisca Pacheco",
                        "badge": 158696,
                        "email": "franciscapacheco@ecolight.com",
                        "department": 764,
                        "status": "Offline",
                        "lastLogin": "31-01-2022 04:25:42 EST",
                        "clearance": false,
                        "yearsEmployed": 7
                    },
                    {
                        "name": "Franks Morin",
                        "badge": 155497,
                        "email": "franksmorin@ecolight.com",
                        "department": 869,
                        "status": "Offline",
                        "lastLogin": "19-08-2018 07:59:58 EST",
                        "clearance": false,
                        "yearsEmployed": 2
                    },
                    {
                        "name": "Hobbs James",
                        "badge": 159677,
                        "email": "hobbsjames@ecolight.com",
                        "department": 159,
                        "status": "Away",
                        "lastLogin": "05-04-2020 11:18:41 EST",
                        "clearance": false,
                        "yearsEmployed": 8
                    },
                    {
                        "name": "Constance Tucker",
                        "badge": 159441,
                        "email": "constancetucker@ecolight.com",
                        "department": 772,
                        "status": "Offline",
                        "lastLogin": "24-01-2022 07:26:39 EST",
                        "clearance": true,
                        "yearsEmployed": 17
                    },
                    {
                        "name": "Schroeder Dalton",
                        "badge": 155303,
                        "email": "schroederdalton@ecolight.com",
                        "department": 696,
                        "status": "Busy",
                        "lastLogin": "13-06-2020 11:28:41 EST",
                        "clearance": true,
                        "yearsEmployed": 2
                    },
                    {

                        "name": "Phelps Cannon",
                        "badge": 150436,
                        "email": "phelpscannon@ecolight.com",
                        "department": 400,
                        "status": "Offline",
                        "lastLogin": "09-09-2018 11:30:58 EST",
                        "clearance": true,
                        "yearsEmployed": 29
                    },
                    {
                        "name": "Alyson Kirby",
                        "badge": 152230,
                        "email": "alysonkirby@ecolight.com",
                        "department": 751,
                        "status": "Online",
                        "lastLogin": "05-03-2019 10:07:23 EST",
                        "clearance": false,
                        "yearsEmployed": 1
                    },
                    {
                        "name": "Michele Farley",
                        "badge": 158149,
                        "email": "michelefarley@ecolight.com",
                        "department": 550,
                        "status": "Away",
                        "lastLogin": "15-05-2022 03:05:18 EST",
                        "clearance": false,
                        "yearsEmployed": 36
                    },
                    {

                        "name": "Mcfadden Moore",
                        "badge": 156056,
                        "email": "mcfaddenmoore@ecolight.com",
                        "department": 871,
                        "status": "Busy",
                        "lastLogin": "06-04-2018 01:23:26 EST",
                        "clearance": true,
                        "yearsEmployed": 22
                    },
                    {
                        "name": "Clarissa Mclean",
                        "badge": 151748,
                        "email": "clarissamclean@ecolight.com",
                        "department": 445,
                        "status": "Offline",
                        "lastLogin": "04-09-2022 11:09:44 EST",
                        "clearance": true,
                        "yearsEmployed": 31
                    },
                    {
                        "name": "Louise Sears",
                        "badge": 154808,
                        "email": "louisesears@ecolight.com",
                        "department": 576,
                        "status": "Offline",
                        "lastLogin": "19-11-2016 01:03:45 EST",
                        "clearance": false,
                        "yearsEmployed": 4
                    },
                    {
                        "name": "Paulette Garner",
                        "badge": 151776,
                        "email": "paulettegarner@ecolight.com",
                        "department": 403,
                        "status": "Away",
                        "lastLogin": "01-03-2015 03:22:12 EST",
                        "clearance": false,
                        "yearsEmployed": 6
                    },
                    {
                        "name": "Katharine Ray",
                        "badge": 152685,
                        "email": "katharineray@ecolight.com",
                        "department": 537,
                        "status": "Away",
                        "lastLogin": "01-08-2021 11:27:03 EST",
                        "clearance": true,
                        "yearsEmployed": 15
                    },
                    {
                        "name": "Sherri Bartlett",
                        "badge": 157031,
                        "email": "sherribartlett@ecolight.com",
                        "department": 454,
                        "status": "Busy",
                        "lastLogin": "27-06-2020 03:56:32 EST",
                        "clearance": false,
                        "yearsEmployed": 33
                    },
                    {
                        "name": "Mclean Brooks",
                        "badge": 156385,
                        "email": "mcleanbrooks@ecolight.com",
                        "department": 394,
                        "status": "Online",
                        "lastLogin": "28-01-2014 07:34:45 EST",
                        "clearance": false,
                        "yearsEmployed": 18
                    }
                ]
            },
            isResponsive,
            clickable
        )
    )