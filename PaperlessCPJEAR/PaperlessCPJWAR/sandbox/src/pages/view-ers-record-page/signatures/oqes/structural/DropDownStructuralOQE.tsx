import React, {useState} from 'react';
import { Autocomplete, TextField } from '@mui/material';
import { OqeField } from '../../../../../model/ers/ErsSignoff';
import { isStructuralOqeDisabledBasedOnOtherOqes } from '../../utils';
import Collapse from "@mui/material/Collapse";

interface DropDownStructuralOQEProps {
  fieldObj: OqeField;
  onChange: (key: string, value: any, secondaryValue?: string) => void;
  oqes: OqeField[];
}

export default function DropDownStructuralOQE({ fieldObj, oqes, onChange }: DropDownStructuralOQEProps) {
  const isDisabled = React.useMemo(() => isStructuralOqeDisabledBasedOnOtherOqes(oqes, fieldObj.legacyName) || fieldObj.readOnly === 'Y', [oqes]);
  const optionsList = fieldObj?.dropDown?.map((obj) => obj.oqeOption).filter(Boolean);
  const isRequired = fieldObj.required === 'T';

  if (!isRequired) optionsList?.unshift('');

  return (
      <>
    <Autocomplete
      disabled={isDisabled}
      autoComplete
      autoHighlight
      clearOnEscape
      fullWidth
      defaultValue={''}
      renderOption={(props: object, option: any, state: object) => <div {...props}>{!isRequired && option === '' ? 'None' : option}</div>}
      options={optionsList || []}
      value={fieldObj.value || ''}
      onChange={(event, newValue) => {
        onChange(fieldObj.labelName, newValue, '');
      }}
      renderInput={(params) => (
        <TextField
          autoComplete='off'
          helperText=' '
          variant='filled'
          {...params}
          required={fieldObj.required === 'T'}
          inputProps={{
            ...params.inputProps,
            maxLength: fieldObj.length,
            style: { ...params.inputProps.style, textTransform: 'uppercase' },
          }}
          label={fieldObj.labelName}
        />
      )}
    />
    </>
  );
}
