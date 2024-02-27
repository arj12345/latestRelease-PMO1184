import React from 'react';
import { OqeField } from '../../../../../model/ers/ErsSignoff';
import { isStructuralOqeDisabledBasedOnOtherOqes } from '../../utils';
import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Typography } from '@mui/material';

interface RadioButtonOQEProps {
  fieldObj: OqeField;
  onChange: (key: string, value: any) => void;
  oqes: OqeField[];
}

export default function RadioButtonOQE({ fieldObj, oqes, onChange }: RadioButtonOQEProps) {
  const isDisabled = React.useMemo(() => isStructuralOqeDisabledBasedOnOtherOqes(oqes, fieldObj.legacyName) || fieldObj.readOnly === 'Y', [oqes]);
  const optionsList = fieldObj?.radioButton?.map((obj) => obj.oqeOption).filter(Boolean);;
  const isRequired = fieldObj.required === 'T';

  if (!isRequired) optionsList?.unshift('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(fieldObj.labelName, e.target.value);
  };

  return (
    <FormControl disabled={isDisabled} style={{marginBottom:'1.5rem', marginTop:'.5rem'}}>
      <FormLabel component={'div'}>
        <Typography  color='textPrimary' variant='subtitle1'>{`${fieldObj.labelName}${isRequired ? ' *' : ''}`}</Typography>
      </FormLabel>

      <RadioGroup value={fieldObj.value || ''} defaultValue={!isRequired ? '' : ''} onChange={handleChange}>
        {optionsList?.map((item) => {
          return <FormControlLabel key={item} value={item} control={<Radio />} label={!isRequired && item === '' ? 'None' : item} />;
        })}
      </RadioGroup>
    </FormControl>
  );
}
