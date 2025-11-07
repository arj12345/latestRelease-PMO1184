import {Paper} from "@mui/material";
import {EmptySignatureCardProps} from "./EmptySignatureCardProps";

export function EmptySignatureCard({isCurrent}: EmptySignatureCardProps) {
    return <Paper
        variant="outlined"
        style={{display: "flex", alignItems: "center", justifyContent: 'center', height: '10rem'}}
    >
        No {isCurrent ? 'Current' : 'Previous'} Signatures yet!
    </Paper>
}