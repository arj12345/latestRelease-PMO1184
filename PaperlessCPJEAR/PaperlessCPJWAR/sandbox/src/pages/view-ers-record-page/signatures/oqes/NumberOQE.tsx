import React, { ChangeEvent } from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { TextField } from '@mui/material';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';
import {isNumber} from "../../../../utils/Strings";
import { ErrorType } from '../SignRoutingStepDrawer';
import { getParentOQE } from './additionalRequirements';

interface NumberOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
  disableComponent: boolean;
  oqeRequiredBool: boolean;
  errors:ErrorType;
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>
  id: string;
  setCurrentWeldCountValue: (value: string) => void;
}

export default function NumberOQE({ fieldObj, oqes, onChange, disableComponent, oqeRequiredBool, errors, setErrors, setCurrentWeldCountValue, id}: NumberOQEProps) {
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe), [oqes]);
  const error = errors[fieldObj.oqe];
  const isOQEConditional =  getParentOQE(fieldObj.additionalRequirements);


  function handleInputChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
 
    isNumber(e.target.value) && onChange(fieldObj.oqe, e.target.value);
    if (id === 'WELDER_COUNT') {
      setCurrentWeldCountValue(e.target.value);
    }

    setErrors(prev=>({...prev, [fieldObj.oqe]:''}));
  }

  if (fieldObj.displayType2 === 'DECIMAL') {
    //TODO
    // if this is decimal do we need to return Textfiled with unique specification
  }

  return (
    <TextField
      autoComplete='off'
      helperText={error?error:isOQEConditional?'Conditionally required':' '}
      error={!!error}
      fullWidth
      variant='filled'
      value={fieldObj.value || ''}
      key={fieldObj.oqe}
      //TODO make sure to grab disabled from additionalRequirements json string
      disabled={isDisabled}
      inputProps={{ maxLength: fieldObj.maxLength, style: { textTransform: 'uppercase' } }}
      maxRows={fieldObj.maxLength > 25 ? 2 : 1}
      multiline
      onChange={handleInputChange}
      required={isRequired}
      label={fieldObj.oqeDisplayname}
    />
  );
}
