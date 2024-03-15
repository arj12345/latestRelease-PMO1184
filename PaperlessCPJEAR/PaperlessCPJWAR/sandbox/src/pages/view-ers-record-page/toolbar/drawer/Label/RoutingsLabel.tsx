import {DispatchType, RootState} from "../../../../../redux/store";
import {useDispatch, useSelector} from "react-redux";
import {selectUserProfileRequest} from "../../../../../redux/selectors";
import {UserProfile} from "../../../../../model";
import {Skeleton, Typography} from "@mui/material";
import * as React from "react";
import {useEffect} from "react";
import {getUserProfile} from "../../../../../redux/actions";
import axios from "axios";
import {D604DateFormat} from "../../../../../utils/DateFormatter";
import {RoutingsLabelProps} from "./RoutingsLabelProps";

export const RoutingsLabel = (props: RoutingsLabelProps) => {

    const {routing, processType} = props;
    const dispatch: DispatchType = useDispatch();
    const badge = (processType === "Other") ? !!routing.signatures && routing.signatures[0].badge : routing.signature.badge;
    const userInfoResponse = useSelector((state: RootState) => selectUserProfileRequest(state, badge));
    const userInfo: UserProfile | null = useSelector((state: RootState) => selectUserProfileRequest(state, badge))?.data;

    const fullName = userInfoResponse?.isFetching ? <Skeleton animation="pulse"/> : userInfo ? userInfo.fullName : "User Not Found";

    useEffect(() => {
        dispatch(getUserProfile({cancelTokenSource: axios.CancelToken.source()}, badge))
            .then()
            .catch(Error)
    }, [badge]);

    //Some Desktop Routings have no signatures
    const desktopSignMessage = (!!routing.signatures ? `Signed ${routing?.signatures?.[0].date} by ${fullName} (${routing?.signatures?.[0].badge})` : ``);

    const label1 = (processType === "Other") ? `${routing.operation} (${routing.status})` : `${routing.signature.routingType} (${routing.signature.signType})`;
    const label2 = (processType === "Other") ? desktopSignMessage : `Signed ${D604DateFormat(routing.signature.dateTime)} by ${fullName} (${badge})`;
    return (
        <div>
            <Typography variant="subtitle2">{label1}</Typography>
            <Typography variant="caption" display="block">{label2}</Typography>
        </div>
    );
};