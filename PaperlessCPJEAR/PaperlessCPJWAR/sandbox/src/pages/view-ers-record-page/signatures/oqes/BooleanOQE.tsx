import React from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';

interface BooleanOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
}

export default function BooleanOQE({ fieldObj, oqes, onChange }: BooleanOQEProps) {
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe), [oqes]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(fieldObj.oqe, e.target.value);
  };

  //TODO ask Sean about tooltip on radio buttons

  return (
    <FormControl disabled={isDisabled}>
      <FormLabel>{`${fieldObj.oqeDisplayname}${isRequired ? ' *' : ''}`}</FormLabel>
      <RadioGroup value={fieldObj.value || 'NO'} defaultValue='NO' onChange={handleChange}>
        <FormControlLabel value='YES' control={<Radio />} label='YES' />
        <FormControlLabel value='NO' control={<Radio />} label='NO' />
      </RadioGroup>
    </FormControl>
  );
}
