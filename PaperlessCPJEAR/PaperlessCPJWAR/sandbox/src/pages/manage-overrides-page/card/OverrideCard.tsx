import {
    Card,
    CardContent,
    CardHeader,
    Divider,
    Grid,
    IconButton,
    Skeleton,
    Tooltip,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";
import PersonOffOutlinedIcon from "@mui/icons-material/PersonOffOutlined";
import CategoryIcon from "@mui/icons-material/Category";
import {D604DateFormat} from "../../../utils/DateFormatter";
import React, {useEffect} from "react";
import {OverrideCardProps} from "./OverrideCardProps";
import {DispatchType, RootState} from "../../../redux/store";
import {useDispatch, useSelector} from "react-redux";
import {selectUserProfileRequest} from "../../../redux/selectors";
import {UserProfile} from "../../../model";
import {getUserProfile} from "../../../redux/actions";
import axios from "axios";


export function OverrideCard(props: OverrideCardProps) {

    const theme = useTheme()

    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"))

    const {index, item, onDisableOverride} = props

    const badge = item.id.badge

    const dispatch: DispatchType = useDispatch()
    const userInfoResponse = useSelector((state: RootState) => selectUserProfileRequest(state, badge))
    const userInfo: UserProfile | null = useSelector((state: RootState) => selectUserProfileRequest(state, badge))?.data

    useEffect(() => {
        dispatch(getUserProfile({cancelTokenSource: axios.CancelToken.source()}, badge))
            .then()
            .catch(Error)
    }, [badge])

    return  <Grid key={index} item xs={isMobile ? 12 : 4} sx={{paddingTop: "0"}}>
        <Card style={{height: "100%"}}>
            <CardHeader
                style={{paddingBottom: "0"}}
                action={<Tooltip title={item.active == "N" ? "" : "Disable"}>
                                                        <span>
                                                            <IconButton disabled={item.active == "N"}
                                                                        onClick={() => onDisableOverride(item)}>
                                                                <PersonOffOutlinedIcon/>
                                                            </IconButton>
                                                        </span>
                </Tooltip>
                }
                title={
                    <Typography variant={"subtitle1"}
                                color={item.active == "N" ? "text.disabled" : ""}>
                        {userInfoResponse?.isFetching ?
                            <Skeleton/> : userInfo ? userInfo.fullName : "User Not Found"}
                        {` (${badge})`}
                    </Typography>
                }
                subheader={
                    <Typography variant={"body2"}
                                color={item.active == "N" ? "text.disabled" : "textPrimary"}>
                        Override for {item.id.routingType}
                    </Typography>


                }

            />

            <CardContent>
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "1rem"
                }}>
                    <CategoryIcon
                        style={{color: item.active == "N" ? theme.palette.text.disabled : theme.palette.primary.dark}}/>
                    <Typography variant="body2"
                                color={item.active == "N" ? "text.disabled" : "primary.dark"}
                                style={{marginLeft: ".5rem"}}>
                        {"Type: " + item.id.validationType}
                    </Typography>
                </div>

                <Typography variant="overline" style={{marginTop: "1.5rem"}}
                            color={item.active == "N" ? "text.disabled" : "textSecondary"}>
                    OVERRIDE COMMENTS
                </Typography>
                <Typography variant="body1"
                            color={item.active == "N" ? "text.disabled" : ""}
                            style={{overflowWrap: "anywhere"}}>
                    {item.overrideComment}
                </Typography>
                <Divider style={{
                    marginLeft: "-1.5rem",
                    marginRight: "-1.5rem",
                    marginTop: "1rem",
                    marginBottom: "1rem"
                }}/>

                <div style={{display: "flex"}}>
                    <div style={{display: "flex", flexDirection: "column"}}>
                        <Typography variant="caption" color="text.disabled"
                                    marginBottom={"1rem"}>
                            {"Created: " + (item.enabledTime ? D604DateFormat(item.enabledTime) : "--")}
                        </Typography>
                        <Typography variant="caption" color="text.disabled">
                            {"Creator Badge: " + (item.enabledBadge || "--")}
                        </Typography>
                    </div>

                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        marginLeft: "1.5rem"
                    }}>
                        <Typography variant="caption" color="text.disabled"
                                    marginBottom={"1rem"}>
                            {"Disabled: " + (item.disabledTime ? D604DateFormat(item.disabledTime) : "--")}
                        </Typography>

                        <Typography variant="caption" color="text.disabled">
                            {"Disabled by badge: " + (item.disabledBadge || "--")}
                        </Typography>
                    </div>
                </div>


            </CardContent>
        </Card>
    </Grid>
}