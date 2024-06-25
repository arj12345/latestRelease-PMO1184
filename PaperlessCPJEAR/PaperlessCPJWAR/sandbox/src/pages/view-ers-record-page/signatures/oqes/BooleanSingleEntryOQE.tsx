import React from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, TextField, Typography } from '@mui/material';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';
import { DEFAULT_OQE_LENGTH } from '../../../../constants/Numbers';
import { ErrorType } from '../SignRoutingStepDrawer';
import { getParentOQE } from './additionalRequirements';
import Collapse from "@mui/material/Collapse";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

interface BooleanSingleEntryOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
  errors: ErrorType;
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>;
  previousOQEValue:string|undefined;
  isValidating: boolean;
}

type RadioButtonString = 'YES' | 'NO';

export default function BooleanSingleEntryOQE({ fieldObj, oqes, onChange, errors, setErrors, previousOQEValue, isValidating}: BooleanSingleEntryOQEProps) {
  const isRequired = isOqeRequired(fieldObj);
  const [radio, setRadio] = React.useState<RadioButtonString>('NO');
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe), [oqes]);
  const isOQEConditional = getParentOQE(fieldObj.additionalRequirements) && isOqeRequired(fieldObj);
  const error = errors[fieldObj.oqe]?.length<=24 ? errors[fieldObj.oqe] : null;
  const longError = errors[fieldObj.oqe]?.length>24 ? errors[fieldObj.oqe] : null;
  const helperText = fieldObj?.additionalRequirements ? JSON.parse(fieldObj?.additionalRequirements)?.helperText : null

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(fieldObj.oqe, e.target.value);
    setErrors(prev=>({...prev, [fieldObj.oqe]:''}));
  };


  React.useEffect(()=>{
    if(!previousOQEValue) return;

    if(fieldObj?.value === undefined){
      onChange(fieldObj.oqe, previousOQEValue);
    }

  },[previousOQEValue, fieldObj])

  //TODO make sure to pass in a empty string value for payload if this radio is set to NO
  //TODO ask Sean about tooltip on radio buttons

  return (
    <>
      <FormControl sx ={{marginBottom:'1rem'}} disabled={isDisabled  || isValidating}>
        <FormLabel component={'div'}>
          <Typography color='textPrimary' variant='subtitle1'>{`${fieldObj.oqeDisplayname}${isRequired ? ' *' : ''}`}</Typography>
        </FormLabel>
        <RadioGroup value={radio} onChange={(e) => setRadio(e.target.value as RadioButtonString)}>
          <FormControlLabel value='NO' control={<Radio />} label='NO' />
          <FormControlLabel value='YES' control={<Radio />} label='YES' />
        </RadioGroup>
      </FormControl>
      {radio === 'YES' ? (
        <TextField
          autoComplete='off'
          helperText={error ? error : isOQEConditional ? 'Conditionally required' : helperText ? helperText : ' '}
          fullWidth
          variant='filled'
          value={fieldObj.value || ''}
          key={fieldObj.oqe}
          error={!!error || !!longError}
          disabled={isDisabled || isValidating}
          inputProps={{ maxLength: fieldObj.maxLength || DEFAULT_OQE_LENGTH, style: { textTransform: 'uppercase' } }}
          maxRows={(fieldObj.maxLength || DEFAULT_OQE_LENGTH) > 25 ? 2 : 1}
          multiline
          onChange={handleChange}
          required={fieldObj.oqeRequired === 'Y'}
          label={fieldObj.oqeDisplayname}
        />
      ) : undefined}
      <Collapse in={!!longError}>
        <div style={{
          display: 'flex',
          marginTop: '.5rem',
          marginBottom: '1.5rem',
          alignItems: 'center',
          textAlign: 'left',
          gap: '.5rem'
        }}>
          <ErrorOutlineIcon color='error'/>
          <Typography component={'div'} variant='caption'
                      color={'textSecondary'}><i>{longError || ''}</i></Typography>
        </div>
      </Collapse>
    </>
  );
}
