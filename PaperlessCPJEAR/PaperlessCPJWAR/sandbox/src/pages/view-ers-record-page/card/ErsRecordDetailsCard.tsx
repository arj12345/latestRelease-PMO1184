import {ErsRecordDetailsCardProps} from "./ErsRecordDetailsCardProps";
import {Icon, Paper, styled, Typography} from "@mui/material";
import { ErsRecordIcon } from "../../../svg/ErsRecordIcon";
import {ErsRecordIconDisabled} from "../../../svg/ErsRecordIconDisabled";
import getProcessType from "../../../utils/ers";
import {useSelector} from "react-redux";
import {RootState} from "../../../redux/store";
import {selectERSOverallData} from "../../../redux/selectors";
import {PROCESS_TYPES} from "../../../constants/Strings";


const PaperStyled = styled(Paper)(({theme}) => ({
    padding: "1.5rem",
    display: 'flex',
    alignItems: 'center',
    marginBottom: '.5rem',
    justifyContent: 'space-between'
})) as typeof Paper

const TextContainer = styled('div')(({theme}) => ({
   justifyContent: 'center'
}))

export function ErsRecordDetailsCard(props: ErsRecordDetailsCardProps) {

    const {ersDetails, isCurrentSequence} = props

    const {xref, sequence, rev, jointNum, hull, drawing} = ersDetails

    const overallData = useSelector((state: RootState) => selectERSOverallData(state, xref))?.data

    const processType = getProcessType(ersDetails)

    const currentRouting = (() => {
        if(processType !== PROCESS_TYPES.OTHER){
            if (overallData?.data.length) {
                return overallData.data[0].currentRouting
            }
        }
        return ersDetails.nextJob
    })()

    return <PaperStyled
        sx={(theme) => ({
            backgroundColor: isCurrentSequence ? 'primary.lighter' : theme.palette.mode === 'dark' ? 'grey.800' : 'grey.300'
        })}>
        <div style={{gap: '1.5rem', display: 'flex', alignItems: 'center'}}>
            {isCurrentSequence ? <ErsRecordIcon style={{height: '2.625rem'}}/> : <ErsRecordIconDisabled style={{height: '2.625rem'}}/>}
        <TextContainer>
            <Typography variant={'h6'} color={isCurrentSequence ? 'primary.darker' : 'text.primary'}>
                {`XREF ${xref} / Seq ${sequence}`}
            </Typography>
            <Typography variant={'body2'} color={isCurrentSequence ? 'primary.dark' : 'text.secondary'}>
                {`Hull: ${hull} • Joint: ${jointNum} • Drawing: ${drawing} • Rev: ${rev}`}
            </Typography>
        </TextContainer>
        </div>
        <Typography variant={'subtitle1'} fontStyle={'italic'} color={isCurrentSequence ? 'primary.darker' : 'text.primary'}>
            {`Routing: ${currentRouting}`}
        </Typography>
    </PaperStyled>
}