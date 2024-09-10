import React, {useEffect, useState} from 'react';
import { OqeField } from '../../../../../model/ers/ErsSignoff';
import {isStructuralOqeDisabledBasedOnConditionalAnswers as isStructuralNotRequiredConditions, isStructuralOqeDisabledBasedOnOtherOqes, isStructuralOqeEnabledBasedOnConditionalAnswers as isStructuralRequiredConditions } from '../../utils';
import {FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, TextField, Typography} from '@mui/material';
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import Collapse from "@mui/material/Collapse";

interface RadioButtonOQEProps {
  fieldObj: OqeField;
  onChange: (key: string, value: any, secondaryValue?: string) => void;
  oqes: OqeField[];
}

export default function RadioButtonOQE({ fieldObj, oqes, onChange }: RadioButtonOQEProps) {
  const isDisabled = React.useMemo(() => isStructuralOqeDisabledBasedOnOtherOqes(oqes, fieldObj.legacyName) || fieldObj.readOnly === 'Y', [oqes]);

  const isNotRequiredStructSpecialCondition = React.useMemo(() => isStructuralNotRequiredConditions(oqes, fieldObj.legacyName), [oqes]);
  const isRequiredSpecialStructural = React.useMemo(() => isStructuralRequiredConditions(oqes, fieldObj.legacyName), [oqes]);

  const optionsList = fieldObj?.radioButton?.map((obj) => obj.oqeOption).filter(Boolean) || [];
  const isRequired = fieldObj.required === 'T';
  const otherLength = fieldObj.radioButton?.find(oqe => oqe.oqeOption === "Other")?.textFieldLength
  // console.log("RADIO OBJECT", fieldObj)

  if (!isRequired) optionsList?.unshift('');

  useEffect(()=>{
    if(fieldObj.value && !optionsList?.includes(fieldObj.value)){
      onChange(fieldObj.labelName, "Other", fieldObj.value);

    }
  }, [])

    //Added for CGOLDM-2499 to clear out payload oqe values when the parent conditional OQE is set to anything other than "Y"
    useEffect(()=>{

      if(isRequiredSpecialStructural){
        fieldObj.required = "T";
        onChange(fieldObj.labelName, "");
      }
      else if(isNotRequiredStructSpecialCondition){
        fieldObj.required = "F";
        onChange(fieldObj.labelName, "");
      }
  
    }, [isRequiredSpecialStructural, isNotRequiredStructSpecialCondition])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(fieldObj.labelName, e.target.value, '');
  };

  const handleChangeOtherValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(fieldObj.labelName, fieldObj.value, e.target.value);
  };

  return (<>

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
                  required={isRequiredSpecialStructural ? false : true}
                  label={"Please Specify"}
              />
          </Collapse>
      </>
  );
}

