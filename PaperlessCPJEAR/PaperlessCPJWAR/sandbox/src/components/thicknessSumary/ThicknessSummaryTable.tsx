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
                                        T1
                                    </TableCell>
                                    <TableCell>
                                        T2
                                    </TableCell>
                                    <TableCell>
                                        T3
                                    </TableCell>
                                    <TableCell>
                                        Kind
                                    </TableCell>
                                    <TableCell>
                                        Type
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {thicknessSummaryData?.layers.map((layer: Layer, index: number) => {
                                    const {washer, T1Number, T2Number, T3Number, kind, type} = layer;
                                    return (
                                        <TableRow>
                                            <TableCell>
                                                {index + 1}
                                            </TableCell>
                                            <TableCell>
                                                {washer}
                                            </TableCell>
                                            <TableCell>
                                                {T1Number}
                                            </TableCell>
                                            <TableCell>
                                                {T2Number}
                                            </TableCell>
                                            <TableCell>
                                                {T3Number}
                                            </TableCell>
                                            <TableCell>
                                                {kind}
                                            </TableCell>
                                            <TableCell>
                                                {type}
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                                <TableRow>
                                    <TableCell colSpan={2} align={"right"}>
                                        Overall Total
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.overallTotal.T1Display}
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.overallTotal.T2Display}
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.overallTotal.T3Display}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={2} align={"right"}>
                                        HDPE Total
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.HDPETotal.T1Display}
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.HDPETotal.T2Display}
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.HDPETotal.T3Display}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={2} align={"right"}>
                                        PPC Total
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.PPCTotal.T1Display}
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.PPCTotal.T2Display}
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.PPCTotal.T3Display}
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell colSpan={2} align={"right"}>
                                        Beads Total
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.beadsTotal.T1Display}
                                    </TableCell>
                                    <TableCell>
                                        {thicknessSummaryData?.beadsTotal.T2Display}
                                    </TableCell>
                                    <TableCell>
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