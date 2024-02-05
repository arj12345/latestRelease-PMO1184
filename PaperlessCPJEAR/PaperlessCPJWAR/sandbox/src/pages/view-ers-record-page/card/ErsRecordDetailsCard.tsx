import {ErsRecordDetailsCardProps} from "./ErsRecordDetailsCardProps";
import {Grid, Paper, styled, Typography, useMediaQuery, useTheme} from "@mui/material";
import {ErsRecordIcon} from "../../../svg/ErsRecordIcon";
import {ErsRecordIconDisabled} from "../../../svg/ErsRecordIconDisabled";
import getProcessType from "../../../utils/ers";
import {useSelector} from "react-redux";
import {RootState} from "../../../redux/store";
import {selectERSOverallData} from "../../../redux/selectors";
import {PROCESS_TYPES} from "../../../constants/Strings";


const PaperStyled = styled(Paper)(({theme}) => ({
    padding: "1.5rem",
    display: 'flex',
})) as typeof Paper

const TextContainer = styled('div')(({theme}) => ({
    justifyContent: 'center'
}))

export function ErsRecordDetailsCard(props: ErsRecordDetailsCardProps) {

    const {ersDetails, isCurrentSequence} = props

    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"))

    const {xref, sequence, rev, jointNum, hull, drawing} = ersDetails

    const overallData = useSelector((state: RootState) => selectERSOverallData(state, xref))?.data

    const processType = getProcessType(ersDetails)

    const currentRouting = (() => {
        if (processType !== PROCESS_TYPES.OTHER) {
            if (overallData?.data.length) {
                return overallData.data[0].currentRouting
            }
        }
        return ersDetails.nextJob
    })()

    return <PaperStyled
        sx={(theme) => ({
            backgroundColor: isCurrentSequence ? 'primary.lighter' : theme.palette.mode === 'dark' ? 'grey.800' : 'grey.300',
            flexDirection: isMobile ? 'column' : '',
            justifyContent: isMobile ? 'flex-start' : 'space-between',
            marginBottom: isMobile ? '1.5rem' : ".5rem",
            alignItems: isMobile ? '' : 'center'
        })}>

        <div style={{display: 'flex', justifyContent: isMobile ? 'flex-start' : '', marginBottom: isMobile ? '1rem' : ''}}>
            {isCurrentSequence ? <ErsRecordIcon style={{height: '2.625rem'}}/> :
                <ErsRecordIconDisabled style={{height: '2.625rem'}}/>}
        </div>

        <Grid container style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginLeft: isMobile ? '' : '1.5rem'
        }}>
            <Grid item>
                <TextContainer>
                    <Typography variant={'h6'} color={isCurrentSequence ? 'primary.darker' : 'text.primary'}>
                        {`XREF ${xref} / Seq ${sequence}`}
                    </Typography>
                    <Typography variant={'body2'} color={isCurrentSequence ? 'primary.dark' : 'text.secondary'}>
                        {`Hull: ${hull} • Joint: ${jointNum} • Drawing: ${drawing} • Rev: ${rev}`}
                    </Typography>
                </TextContainer>

            </Grid>
            <Grid item style={{paddingTop: isMobile ? '1rem' : ''}}>
                <Typography variant={'subtitle1'} fontStyle={'italic'}
                            color={isCurrentSequence ? 'primary.darker' : 'text.primary'}>
                    {`Routing: ${currentRouting}`}
                </Typography>
            </Grid>
        </Grid>
    </PaperStyled>
}