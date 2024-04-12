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
    const otherLength = fieldObj.radioButton?.find(oqe => oqe.oqeOption === "Other")?.textFieldLength
    //TODO talk to victor to see if we need to remove Other logic from dropdowns

  if (!isRequired) optionsList?.unshift('');

    const handleChangeOtherValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(fieldObj.labelName, fieldObj.value, e.target.value);
    };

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
          <Collapse in={fieldObj.value === "Other"}>
              <TextField
                  fullWidth
                  autoComplete='off'
                  helperText=' '
                  variant='filled'
                  value={fieldObj.secondaryValue}
                  key={"Other"}
                  disabled={isDisabled}
                  inputProps={{ maxLength: otherLength ? parseInt(otherLength) : undefined, style: { textTransform: 'uppercase' } }}
                  maxRows={otherLength ? parseInt(otherLength) : 0 > 25 ? 2 : 1}
                  multiline
                  onChange={handleChangeOtherValue}
                  required={true}
                  label={"Please Specify"}
              />
          </Collapse>
    </>
  );
}
