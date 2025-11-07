import React, {useState} from "react";
import {
    Card,
    CardContent,
    CardHeader,
    Collapse,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {ErsDetails} from "../../model";
import {RootState} from "../../redux/store";
import {useSelector} from "react-redux";
import {selectSummaryThicknessData} from "../../redux/selectors";
import {GetSummaryThicknessDataState, Layer} from "../../model/internal/Miscellaneous";

interface ThicknessSummaryTableProps {
    ersDetails: ErsDetails
}

export default function ThicknessSummaryTable({ersDetails}: ThicknessSummaryTableProps) {
    const {xref, sequence} = ersDetails;
    const [showThicknessSummary, setShowThicknessSummary] = useState<boolean>(true);
    const thicknessSummaryRequest = useSelector<RootState, GetSummaryThicknessDataState>(
        (state: RootState) => selectSummaryThicknessData(state, xref, sequence)
    );
    const thicknessSummaryData = thicknessSummaryRequest?.data;

    function handleToggleShowThicknessSummary() {
        setShowThicknessSummary(!showThicknessSummary);
    }

    return (
        <Card sx={{marginTop: "1.5rem"}}>
            <CardHeader
                title={"Thickness Summary"}
                action={
                    <IconButton
                        onClick={handleToggleShowThicknessSummary}
                        sx={{
                            marginLeft: "2rem",
                            rotate: showThicknessSummary ? '180deg' : '0'
                        }}
                    >
                        <ExpandMoreIcon/>
                    </IconButton>
                }
            />
            <Collapse in={showThicknessSummary} timeout={"auto"}>
                <CardContent>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>
                                        Layer
                                    </TableCell>
                                    <TableCell>
                                        Washer
                                    </TableCell>
                                    <TableCell>
                                        Kind
                                    </TableCell>
                                    <TableCell>
                                        Type
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        T1
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        T2
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        T3
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {thicknessSummaryData?.layers.map((layer: Layer, index: number) => {
                                    const {washer, T1, T2, T3, kind, type} = layer;
                                    return (
                                        <TableRow>
                                            <TableCell>
                                                {index + 1}
                                            </TableCell>
                                            <TableCell>
                                                {washer}
                                            </TableCell>
                                            <TableCell>
                                                {kind}
                                            </TableCell>
                                            <TableCell>
                                                {type}
                                            </TableCell>
                                            <TableCell align={"right"}>
                                                {T1}
                                            </TableCell>
                                            <TableCell align={"right"}>
                                                {T2}
                                            </TableCell>
                                            <TableCell align={"right"}>
                                                {T3}
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                                <TableRow>
                                    <TableCell colSpan={4} align={"right"}>
                                        Overall Total
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.overallTotal.T1Display}
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.overallTotal.T2Display}
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.overallTotal.T3Display}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={4} align={"right"}>
                                        HDPE Total
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.HDPETotal.T1Display}
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.HDPETotal.T2Display}
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.HDPETotal.T3Display}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={4} align={"right"}>
                                        PPC Total
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.PPCTotal.T1Display}
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.PPCTotal.T2Display}
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.PPCTotal.T3Display}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={4} align={"right"}>
                                        Beads Total
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.beadsTotal.T1Display}
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.beadsTotal.T2Display}
                                    </TableCell>
                                    <TableCell align={"right"}>
                                        {thicknessSummaryData?.beadsTotal.T3Display}
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </CardContent>
            </Collapse>
        </Card>
    )
}