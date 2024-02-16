import React from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { Autocomplete, TextField } from '@mui/material';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';

interface DropDownOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
  freeSolo?: boolean;
}

export default function DropDownOQE({ fieldObj, oqes, onChange, freeSolo }: DropDownOQEProps) {
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe), [oqes]);
  const optionsList = fieldObj.dropdownList.split(', ') || [];
  const [inputValue, setInputValue] = React.useState('');

  return (
    <Autocomplete
      disabled={isDisabled}
      autoComplete
      autoHighlight
      clearOnEscape
      fullWidth
      freeSolo={!!freeSolo}
      options={optionsList || []}
      value={fieldObj.value || ''}
      onInputChange={(event, newInputValue) => {
        setInputValue(newInputValue);
      }}
      onBlur={(e) => {
        if (freeSolo) {
          onChange(fieldObj.oqe, inputValue);
        }
      }}
      onChange={(event, newValue) => {
        onChange(fieldObj.oqe, newValue);
      }}
      renderInput={(params) => (
        <TextField
          variant='filled'
          {...params}
          required={isRequired}
          inputProps={{
            ...params.inputProps,
            maxLength: fieldObj.maxLength,
            style: { ...params.inputProps.style, textTransform: 'uppercase' },
          }}
          label={fieldObj.oqeDisplayname}
        />
      )}
    />
  );
}
