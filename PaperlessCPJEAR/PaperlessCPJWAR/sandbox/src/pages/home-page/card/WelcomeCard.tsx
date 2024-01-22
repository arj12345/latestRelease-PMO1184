import {WelcomeCardProps} from "./WelcomeCardProps";
import {alpha, Avatar, Grid, Paper, Skeleton, SkeletonProps, Stack, styled, Typography} from "@mui/material";
import {BusinessOutlined, LocalPoliceOutlined} from "@mui/icons-material";

const PaperStyled = styled(Paper)(({theme}) => ({
    padding: '3rem',
    width: '100%',
    background: `linear-gradient(.38turn, ${theme.palette.info.dark}, ${theme.palette.error.light})`
}))

const AvatarStyled = styled(Avatar)(({theme}) => ({
    width: '7.75rem',
    height: '7.75rem',
    color: theme.palette.grey[50],
    backgroundColor: alpha(theme.palette.grey[50], .16)
}))

const Initals = styled(Typography)(({theme}) => ({
    fontSize: '2.75rem',
}))

const Title = styled(Typography)(({theme}) => ({
    marginBottom: '.5rem'
}))

const Subtitle = styled(Typography)(({theme}) => ({
    marginLeft: '.5rem',
    color: theme.palette.grey[50],
    opacity: .54
}))

const Description = styled(Typography)(({theme}) => ({
    maxWidth: '32rem',
    marginTop: '1rem'
}))

const SkeletonStyled = (({...props}: SkeletonProps) =>
        <Skeleton
            animation={'wave'}
            sx={(theme) => ({backgroundColor: alpha(theme.palette.grey[50], .16)})}
            {...props}
        />
)

export default function WelcomeCard(props: WelcomeCardProps) {

    const {badge, deptNum, firstName, lastName, profilePic = ""} = props

    return <PaperStyled>
        <Grid container spacing={4}>
            <Grid item>
                {firstName && lastName ?
                    <AvatarStyled src={profilePic}>{<Initals>{firstName[0]}{lastName[0]}</Initals>}</AvatarStyled>
                    : <SkeletonStyled variant={'circular'}><AvatarStyled/></SkeletonStyled>
                }
            </Grid>
            <Grid item>
                <Title variant={'h4'} color={'grey.50'}>{firstName ? `Welcome back, ${firstName}` : <SkeletonStyled/>}</Title>
                <Stack direction={"row"} gap={2}>
                    <div style={{display: "flex"}}>
                        <LocalPoliceOutlined sx={{color: 'grey.50', opacity: '.54'}}/>
                        <Subtitle>{badge ?? <SkeletonStyled style={{minWidth: '3.375rem'}}/>}</Subtitle>
                    </div>
                    <div style={{display: "flex"}}>
                        <BusinessOutlined sx={{color: 'grey.50', opacity: '.54'}}/>
                        <Subtitle>{deptNum ?? <SkeletonStyled style={{minWidth: '1.6875rem'}}/>}</Subtitle>
                    </div>
                </Stack>
                <Description color={'grey.50'}>
                    User info will appear alongside your activity in this app. Not you?
                    Contact Production Support at (860) 433-LUNG to report the issue.
                </Description>
            </Grid>
        </Grid>
    </PaperStyled>
}