import {ErsRecordDetailsCardProps} from "./ErsRecordDetailsCardProps";
import {Grid, Paper, styled, Typography, useMediaQuery, useTheme} from "@mui/material";
import {ErsRecordIcon} from "../../../svg/ErsRecordIcon";
import {ErsRecordIconDisabled} from "../../../svg/ErsRecordIconDisabled";
import {getCurrentRouting} from "../../../utils/ers";
import {useSelector} from "react-redux";
import {RootState} from "../../../redux/store";
import {selectProcessData} from "../../../redux/selectors";
import {GatherAllData} from "../../../model/internal/Miscellaneous";


const PaperStyled = styled(Paper)(({theme}) => ({
    padding: "1.5rem",
    display: 'flex',
})) as typeof Paper

const TextContainer = styled('div')(({theme}) => ({
    justifyContent: 'center'
}))

export function ErsRecordDetailsCard(props: ErsRecordDetailsCardProps) {

    const {ersInfoData, isCurrentSequence, seq, processType, ersDetails} = props

    const theme = useTheme()
    const isMobile = useMediaQuery(theme.breakpoints.between("xs", "md"))

    const {xref, rev, jointNum, hull, drawing, nextJob} = ersInfoData
    const overallDataResponse = useSelector((state: RootState) => selectProcessData(state, xref || '', ersDetails?.sequence || '', processType));
    const overallData = overallDataResponse?.data as GatherAllData;


    const currentRouting = overallData? getCurrentRouting(processType, overallData, ersDetails) || '': nextJob;

    return <PaperStyled
        sx={(theme) => ({
            backgroundColor: isCurrentSequence ?
                theme.palette.mode === 'dark' ? 'primary.darker' : 'primary.lighter'
                : theme.palette.mode === 'dark' ? 'grey.800' : 'grey.300',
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
                    <Typography variant={'h6'} sx={(theme) => ({color: isCurrentSequence ?
                        theme.palette.mode === 'dark' ? 'primary.lighter' : 'primary.darker'
                        : 'text.primary'})}>
                        {`XREF ${xref} / Seq ${seq}`}
                    </Typography>
                    <Typography variant={'body2'}  sx={(theme) => ({color: isCurrentSequence ?
                            theme.palette.mode === 'dark' ? 'primary.light' : 'primary.darker'
                            : 'text.primary'})}>
                        {`Hull: ${hull} • Joint: ${jointNum} • Drawing: ${drawing} • Rev: ${rev}`}
                    </Typography>
                </TextContainer>

            </Grid>
            <Grid item style={{paddingTop: isMobile ? '1rem' : ''}}>
                <Typography variant={'subtitle1'} fontStyle={'italic'}
                            sx={(theme) => ({color: isCurrentSequence ?
                                    theme.palette.mode === 'dark' ? 'primary.lighter' : 'primary.darker'
                                    : 'text.primary'})}>
                    {`Current Routing: ${currentRouting}`}
                </Typography>
            </Grid>
        </Grid>
    </PaperStyled>
}