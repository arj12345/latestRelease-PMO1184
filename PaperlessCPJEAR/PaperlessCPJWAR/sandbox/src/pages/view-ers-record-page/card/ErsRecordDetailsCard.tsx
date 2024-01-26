import {ErsRecordDetailsCardProps} from "./ErsRecordDetailsCardProps";
import {Icon, Paper, styled, Typography} from "@mui/material";
import { ErsRecordIcon } from "../../../svg/ErsRecordIcon";
import {ErsRecordIconDisabled} from "../../../svg/ErsRecordIconDisabled";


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

    return <PaperStyled
        sx={(theme) => ({
            backgroundColor: isCurrentSequence ? 'primary.lighter' : theme.palette.mode === 'dark' ? 'grey.800' : 'grey.300'
        })}>
        <div style={{gap: '1.5rem', display: 'flex', alignItems: 'center'}}>
            {isCurrentSequence ? <ErsRecordIcon style={{height: '2.625rem'}}/> : <ErsRecordIconDisabled style={{height: '2.625rem'}}/>}
        <TextContainer>
            <Typography variant={'h6'} color={isCurrentSequence ? 'primary.darker' : 'text.primary'}>
                XREF 6q3xw / Seq 02
            </Typography>
            <Typography variant={'body2'} color={isCurrentSequence ? 'primary.dark' : 'text.secondary'}>
                Hull: 801 • Joint: CR28921 P2B • Drawing: GDEBERSTRAING • Rev: A
            </Typography>
        </TextContainer>
        </div>
        <Typography variant={'subtitle1'} fontStyle={'italic'} color={isCurrentSequence ? 'primary.darker' : 'text.primary'}>
            Routing: Tack
        </Typography>
    </PaperStyled>
}