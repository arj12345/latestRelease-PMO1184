import React, { ChangeEvent } from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { TextField } from '@mui/material';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';

interface NumberOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
}

export default function NumberOQE({ fieldObj, oqes, onChange }: NumberOQEProps) {
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe), [oqes]);

  function handleInputChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const reg = /^-?[0-9]\d*(\.\d+)?$/;
    if (!reg.test(e.target.value) && !(e.target.value.length === 0)) {
      if (!(e.target.value === '-')) {
        return;
      }
    }
    onChange(fieldObj.oqe, e.target.value);
  }

  if (fieldObj.displayType2 === 'DECIMAL') {
    //TODO
    // if this is decimal do we need to return Textfiled with unique specification
  }

  return (
    <TextField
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
