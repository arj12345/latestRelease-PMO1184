import { CircularProgress, Dialog, DialogContent, Typography } from "@mui/material";

interface LoaderDialogProps {
    open: boolean,
    message: string
}

export function ThisMayTakeFewMinutes(props: LoaderDialogProps) {

    const {open, message} = props;

    return (<>
        <Dialog open={open}>
            <div style={{ display: "flex", alignItems: "center" }}>
                <DialogContent><CircularProgress color="primary" /></DialogContent>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <DialogContent>
                        <Typography variant="h6">{message}</Typography>
                        <Typography variant="body2" color="textSecondary">This may take a few minutes.</Typography>
                    </DialogContent>
                </div>
            </div>
        </Dialog>
    </>
    )
}
