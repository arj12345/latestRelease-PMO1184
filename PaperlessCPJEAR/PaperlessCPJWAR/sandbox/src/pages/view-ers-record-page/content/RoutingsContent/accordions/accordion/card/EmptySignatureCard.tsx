import {Paper} from "@mui/material";

export function EmptySignatureCard() {
    return <Paper
        variant="outlined"
        style={{display: "flex", alignItems: "center", justifyContent: 'center', height: '10rem'}}
    >
        No Previous Signatures yet!
    </Paper>
}