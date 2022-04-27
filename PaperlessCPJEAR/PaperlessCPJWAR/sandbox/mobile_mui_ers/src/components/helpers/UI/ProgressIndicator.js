import { Container, Box, CircularProgress, LinearProgress } from "@material-ui/core/";
import React from "react";

export default function ProgressIndicator({ message, indicatorType, color }) {
    const [indicatorColor, setIndicatorColor] = React.useState(color ? color : "red");
    const [indicatorTypeDisplay, setIndicatorTypeDisplay] = React.useState(indicatorType === "LINEAR" ? <LinearProgress style={{ color: indicatorColor}} /> : <CircularProgress style={{ color: indicatorColor}} />);

    return (
        <>
            <Container>
                <Box style={{ marginTop: "10%", marginLeft: "30%" }}>
                    {indicatorTypeDisplay}
                </Box>
                <Box style={{ marginTop: "5px", marginLeft: "10%" }}>
                    {message}
                </Box>
            </Container>
        </>
    );
}