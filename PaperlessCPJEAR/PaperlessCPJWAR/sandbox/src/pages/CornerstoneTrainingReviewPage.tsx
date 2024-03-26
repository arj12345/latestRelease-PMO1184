import React, {useEffect, useState} from "react";
import {PageHeader} from "../components/header/PageHeader";
import {CornerstoneTrainingStatuses, Labels} from "../constants/Strings";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "../redux/store";
import {selectCornerStoneExpired, selectMyInfo} from "../redux/selectors";
import {getCornerStoneExpired} from "../redux/actions";
import axios from "axios";
import {Card, CardContent, Chip, Grid, styled, Typography, useTheme} from "@mui/material";
import {ExpiredCornerStone} from "../model/internal/Validations";
import EventIcon from '@mui/icons-material/Event';

const ExpiredTrainingCard = styled(Card)(() => ({
    height: "100%",
}));

const ExpiredTrainingCardContent = styled(CardContent)(() => ({
    height: "100%",
}));

const ExpiredTrainingCardText = styled("div")(() => ({
    display: "flex",
    flexDirection: "column",
    height: "85%"
}));

const DaysDueContainer = styled("span")(() => ({
    display: "flex",
    alignItems: "center",
    marginTop: "2rem"
}));

export default function CornerstoneTrainingReviewPage() {
    const theme = useTheme();
    const dispatch = useDispatch();
    const userData = useSelector((state: RootState) => selectMyInfo(state)).data;
    const userBadge = "107885";  //Test badge with many expired courses
    //const userBadge = userData?.badge || "";
    const expiredCornerStoneTrainingsRequest = useSelector(
        (state: RootState) => selectCornerStoneExpired(state, userBadge)
    );
    const expiredCornerstoneTrainings = expiredCornerStoneTrainingsRequest?.data;
    const [cancelTokenSource] = useState(axios.CancelToken.source());

    useEffect(() => {
        return () => {
            cancelTokenSource.cancel();
        }
    }, []);

    useEffect(() => {
        if (!expiredCornerstoneTrainings && userBadge) {
            const options = {
                cancelTokenSource: cancelTokenSource
            };
            dispatch(getCornerStoneExpired(options, userBadge));
        }
    }, [cancelTokenSource, userBadge, expiredCornerStoneTrainingsRequest]);

    function getChipColor(status: string) {
        switch (status) {
            case CornerstoneTrainingStatuses.EXPIRED:
                return "orange";
            case CornerstoneTrainingStatuses.FAILED:
                return "error";
            case CornerstoneTrainingStatuses.INCOMPLETE_OVERDUE:
                return "secondary";
            case CornerstoneTrainingStatuses.INCOMPLETE:
                return "warning";
            default:
                return "error";
        }
    }

    return (
        <>
            <PageHeader title={Labels.CORNERSTONE_TRAINING_REVIEW}/>
            <Grid container columnSpacing={2} rowSpacing={2}>
                {expiredCornerstoneTrainings?.map((expiredCornerstoneTraining: ExpiredCornerStone) => {
                    const {status, title, daysDue, id} = expiredCornerstoneTraining;
                    const {courseCode} = id;

                    return (
                      <Grid item xs={12} md={4}>
                          <ExpiredTrainingCard>
                            <ExpiredTrainingCardContent>
                                <Chip
                                    size={"small"}
                                    variant={"ghost"}
                                    label={status}
                                    color={getChipColor(status)}
                                />
                                <ExpiredTrainingCardText>
                                    <Typography variant={"subtitle2"} marginTop={"1rem"}>
                                        {title}
                                    </Typography>
                                    <Typography
                                        variant={"body2"}
                                        color={theme.palette.text.secondary}
                                        sx={{
                                            flex: 1
                                        }}
                                    >
                                        Course Code: {courseCode}
                                    </Typography>
                                    <DaysDueContainer>
                                        <EventIcon
                                            sx={{
                                                color: theme.palette.text.disabled,
                                                marginRight: ".5rem"
                                            }}
                                        />
                                        <Typography variant={"caption"} color={theme.palette.text.disabled}>
                                            Days Past Due: {-1 * daysDue}
                                        </Typography>
                                    </DaysDueContainer>
                                </ExpiredTrainingCardText>
                            </ExpiredTrainingCardContent>
                          </ExpiredTrainingCard>
                      </Grid>
                    );
                })}
            </Grid>
        </>
    );
}