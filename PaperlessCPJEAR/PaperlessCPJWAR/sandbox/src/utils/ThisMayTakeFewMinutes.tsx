import { CircularProgress, Dialog, DialogContent, Typography } from "@mui/material";

export function ThisMayTakeFewMinutes(props: any) {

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
