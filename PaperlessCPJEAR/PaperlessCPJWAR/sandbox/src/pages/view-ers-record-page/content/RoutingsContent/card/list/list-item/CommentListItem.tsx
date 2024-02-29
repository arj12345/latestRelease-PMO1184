import {DispatchType, RootState} from "../../../../../../../redux/store";
import {useDispatch, useSelector} from "react-redux";
import {selectUserProfileRequest} from "../../../../../../../redux/selectors";
import {UserProfile} from "../../../../../../../model";
import {useEffect} from "react";
import {getUserProfile} from "../../../../../../../redux/actions";
import axios from "axios";
import {PersonOutlineOutlined} from "@mui/icons-material";
import {Avatar, Divider, ListItem, Skeleton, Typography} from "@mui/material";
import {D604DateFormat} from "../../../../../../../utils/DateFormatter";
import {CommentListItemProps} from "./CommentListItemProps";


export const CommentListItem: (props: CommentListItemProps) => JSX.Element = (({comment, last}) => {

    const dispatch: DispatchType = useDispatch()
    const userInfoResponse = useSelector((state: RootState) => selectUserProfileRequest(state, comment.badge))
    const userInfo: UserProfile | null = useSelector((state: RootState) => selectUserProfileRequest(state, comment.badge))?.data

    useEffect(() => {
        dispatch(getUserProfile({cancelTokenSource: axios.CancelToken.source()}, comment.badge))
            .then()
            .catch(Error)
    }, [comment.badge])

    const avatar = (() => {

        if (userInfo?.firstName) {

            const firstLetter = userInfo.firstName.charAt(0)
            const secondLetter = userInfo.lastName.charAt(0)

            return firstLetter + secondLetter

        } else {
            return <PersonOutlineOutlined/>
        }
    })();

    return (
        <ListItem key={comment.badge + comment.comment + comment.createdTime} disableGutters
                  style={{flexDirection: 'column', padding: 0}}>
            <div style={{display: "flex", alignItems: 'center', width: '100%'}}>
                <Avatar sx={{marginRight: '1rem', backgroundColor: 'grey.600'}}>
                    {avatar}
                </Avatar>
                <div>
                    <Typography variant={'subtitle1'}>
                        {userInfoResponse?.isFetching ? <Skeleton animation="pulse"/> : userInfo ? userInfo.fullName : "User Not Found"}
                        {` (${comment.badge})`}</Typography>
                    <Typography variant={"body2"} color={'text.secondary'}>
                        {D604DateFormat(comment.createdTime)}
                    </Typography>
                </div>
            </div>
            <div style={{display: "flex", width: '100%'}}>
                {!last ? <Divider orientation={"vertical"} flexItem
                                  style={{marginLeft: '1.25rem', marginRight: '2.25rem'}}/>
                    : <div style={{marginLeft: '1.25rem', marginRight: '2.25rem'}}/>
                }
                <div style={{marginBottom: last ? '' : '2.5rem'}}>
                    <Typography style={{margin: '0.5rem 0 0.25rem 0'}}>{comment.comment}</Typography>
                    <Typography variant={'caption'} color={'text.disabled'}>
                        {`
                                ${comment.routingType ? "Routing: " + comment.routingType + " • " : ""}
                                ${"Seq: " + comment.seq}
                                ${comment.dept ? " • Dept: " + comment.dept : ""}
                                ${comment.processCode ? " • Process Code: " + comment.processCode : ""}
                                ${comment.processDescription ? " • Process Description: " + comment.processDescription : ""}
                                ${comment.deficiencyCode ? " • Deficiency Code: " + comment.deficiencyCode : ""}
                                ${comment.deficiencyDescription ? " • Deficiency Description: " + comment.deficiencyDescription : ""}
                            `}
                    </Typography>
                </div>
            </div>
        </ListItem>
    )
})