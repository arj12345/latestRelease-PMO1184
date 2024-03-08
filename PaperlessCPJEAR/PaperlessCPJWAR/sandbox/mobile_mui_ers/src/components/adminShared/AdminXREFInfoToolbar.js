import React from 'react';
import { Box, Container, Divider, Grid, LinearProgress, Typography } from "@material-ui/core/";
import ToggleButton from "@material-ui/lab/ToggleButton";
import ToggleButtonGroup from "@material-ui/lab/ToggleButtonGroup";
import HistoryPreviousSequencesLight from "../xrefHistory/HistoryPreviousSequencesLight";
import { XREFContext } from "../contextStore/xref-context";
import CutChitHelp from "../cutChit/CutChitHelp";

export default function AdminXREFInfoToolbar({ section, handleFormat }) {

    const ctx = React.useContext(XREFContext);

    return (
        <div>
            <Typography component={'span'} align="center">
                <ToggleButtonGroup
                    value={section}
                    onChange={handleFormat}
                    aria-label="text formatting"
                    style={{
                        // backgroundColor: "#dfe6e9",  //City Lights
                        // borderStyle: "dotted"
                        padding: "10px",
                        marginBottom: "10px"
                    }}
                >
                    <ToggleButton
                        value="information"
                        aria-label="information"
                        style={{ padding: "5px" }}
                    >
                        Information
                    </ToggleButton>
                    <ToggleButton
                        value="comments"
                        aria-label="comments"
                        style={{ padding: "5px" }}
                    >
                        Comments
                    </ToggleButton>
                    <ToggleButton
                        value="weldProcedures"
                        aria-label="weldProcedures"
                        style={{ padding: "5px" }}
                    >
                        Weld Procedures
                    </ToggleButton>

                    <HistoryPreviousSequencesLight allJSONData={ctx.thisXREF} />

                    <CutChitHelp />
                </ToggleButtonGroup>
            </Typography>
        </div>
    )
}
