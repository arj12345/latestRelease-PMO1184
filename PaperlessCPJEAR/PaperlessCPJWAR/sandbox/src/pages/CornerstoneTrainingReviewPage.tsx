import React, {useEffect, useState} from "react";
import {PageHeader} from "../components/header/PageHeader";
import {CornerstoneTrainingStatuses, Labels, PROCESS_TYPES} from "../constants/Strings";
import {useDispatch, useSelector} from "react-redux";
import {RootState} from "../redux/store";
import {selectCornerStoneExpired, selectErsDetails, selectMyInfo} from "../redux/selectors";
import {getCornerStoneExpired, getERSDetails} from "../redux/actions";
import axios from "axios";
import {Card, CardContent, Chip, Grid, Skeleton, styled, Typography, useTheme} from "@mui/material";
import {ExpiredCornerStone} from "../model/internal/Validations";
import EventIcon from '@mui/icons-material/Event';
import getProcessType from "../utils/ers";
import {ErsDetails} from "../model";
import {useParams} from "react-router-dom";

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
    const { xref = '' } = useParams();
    //const userBadge = "107885";  //Test badge with many expired courses
    const userBadge = userData?.badge || "";
    const ersDetailsState = useSelector((state: RootState) => selectErsDetails(state, xref));
    const ersDetails: ErsDetails | null = ersDetailsState?.data;
    const processType = ersDetails ? getProcessType(ersDetails) : '';
    const expiredCornerStoneTrainingsRequest = useSelector(
        (state: RootState) => selectCornerStoneExpired(state, userBadge)
    );
    const expiredCornerstoneTrainings = expiredCornerStoneTrainingsRequest?.data;
    const isLoading = ersDetailsState?.isFetching || expiredCornerStoneTrainingsRequest?.isFetching;
    const [cancelTokenSource] = useState(axios.CancelToken.source());

    useEffect(() => {
        return () => {
            cancelTokenSource.cancel();
        }
    }, []);

    // put in this useEffect so if someone refreshes the page we still grab /ersso service so we can derive process type
    useEffect(() => {
        if(!ersDetails){
            const options = {
                cancelTokenSource: cancelTokenSource
            };
            dispatch(getERSDetails(options, xref));
        }
    }, []);

    useEffect(() => {
        if (!expiredCornerstoneTrainings && userBadge) {
            const options = {
                cancelTokenSource: cancelTokenSource
            };
            dispatch(getCornerStoneExpired(options, userBadge));
        }
    }, [userBadge, expiredCornerStoneTrainingsRequest]);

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

    //PMO-1184 Drop 3 CGOLDM-2727 we are now filtering these cornerstone expired courses down based on process type
    // 2/11/26 - Added 2 more courses to this check per JT. A000657 – Nuclear Piping Training - QP.A000798 – Pipefitter Nuclear (NTT).
    function filterTrainingsBasedOnProcessType(expiredCornerStoneTrainings: ExpiredCornerStone[] | null) {
        let filteredTrainings: ExpiredCornerStone[] | null = []

        if (processType === PROCESS_TYPES.P1 || processType === PROCESS_TYPES.P2) {
            filteredTrainings = expiredCornerStoneTrainings?.filter(s => s.id.courseCode === "E176042" || s.id.courseCode === "E176043" || s.id.courseCode === "E176044" || s.id.courseCode === "E166280" || s.id.courseCode === "A000657" || s.id.courseCode === "A000798") || null;
            return filteredTrainings
        }

        return expiredCornerStoneTrainings
    }

    return (
        <>

            <PageHeader title={Labels.CORNERSTONE_TRAINING_REVIEW}/>
            {!isLoading ? (
            <Grid container columnSpacing={2} rowSpacing={2}>
                {filterTrainingsBasedOnProcessType(expiredCornerstoneTrainings)?.map((expiredCornerstoneTraining: ExpiredCornerStone) => {
                    const {status, course_title, daysDue, id} = expiredCornerstoneTraining;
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
                                        {course_title}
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
                )
                :
                <Skeleton variant="rounded" animation={"wave"} style={{height: '70vh', marginTop: '2.5rem'}}/>}
        </>
    );
}