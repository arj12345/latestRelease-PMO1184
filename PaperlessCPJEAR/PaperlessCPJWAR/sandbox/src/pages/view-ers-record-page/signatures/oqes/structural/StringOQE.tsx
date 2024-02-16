import React from 'react';
import { TextField } from '@mui/material';
import { OqeField } from '../../../../../model/ers/ErsSignoff';
import { isStructuralOqeDisabledBasedOnOtherOqes } from '../../utils';

interface StringOQEProps {
  fieldObj: OqeField;
  onChange: (key: string, value: any) => void;
  oqes: OqeField[];
}

export default React.memo(function StringOQE({ fieldObj, onChange, oqes }: StringOQEProps) {
  const isNumber = fieldObj.type.toUpperCase() === 'NUMBER';
  const isDisabled = React.useMemo(() => isStructuralOqeDisabledBasedOnOtherOqes(oqes, fieldObj.legacyName) || fieldObj.readOnly === 'Y', [oqes]);

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    if (isNumber) {
      const reg = /^-?[0-9]\d*(\.\d+)?$/;
      if (!reg.test(e.target.value) && !(e.target.value.length === 0)) {
        if (!(e.target.value === '-')) {
          return;
        }
      }
    }
    onChange(fieldObj.labelName, e.target.value);
  }

  return (
    <TextField
      variant='filled'
      value={fieldObj.value}
      key={fieldObj.sequence}
      disabled={isDisabled}
      inputProps={{ maxLength: fieldObj.length, style: { textTransform: 'uppercase' } }}
      maxRows={parseInt(fieldObj.length) > 25 ? 2 : 1}
      multiline
      onChange={handleInputChange}
      required={fieldObj.required === 'T'}
      label={fieldObj.labelName}
    />
  );
});
