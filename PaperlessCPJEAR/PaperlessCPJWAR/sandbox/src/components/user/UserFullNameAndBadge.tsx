import {UserFullNameAndBadgeProps} from "./UserFullNameAndBadgeProps";
import {DispatchType, RootState} from "../../redux/store";
import {useDispatch, useSelector} from "react-redux";
import {selectUserProfileRequest} from "../../redux/selectors";
import {UserProfile} from "../../model";
import React, {useEffect} from "react";
import {getUserProfile} from "../../redux/actions";
import axios from "axios";
import {Skeleton} from "@mui/material";

export function UserFullNameAndBadge(props: UserFullNameAndBadgeProps): JSX.Element {
    const {badge} = props

    const dispatch: DispatchType = useDispatch()
    const userInfoResponse = useSelector((state: RootState) => selectUserProfileRequest(state, badge))
    const userInfo: UserProfile | null = useSelector((state: RootState) => selectUserProfileRequest(state, badge))?.data

    useEffect(() => {
        dispatch(getUserProfile({cancelTokenSource: axios.CancelToken.source()}, badge))
            .then()
            .catch(Error)
    }, [badge])

    return <>
        {userInfoResponse?.isFetching ?
        <Skeleton/> : userInfo ? userInfo.fullName : "User Not Found"}
    {` (${badge})`}
    </>
}