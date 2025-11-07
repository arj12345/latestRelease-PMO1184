import React, {useEffect, useState} from 'react';
import { OqeField } from '../../../../../model/ers/ErsSignoff';
import {getSpecialStructuralNotRequiredState, getSpecialStructuralRequiredState, isStructuralOqeDisabledBasedOnConditionalAnswers as isStructuralNotRequiredConditions, isStructuralOqeDisabledBasedOnOtherOqes, isStructuralOqeEnabledBasedOnConditionalAnswers as isStructuralRequiredConditions } from '../../utils';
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
  const isRequired = isNotRequiredStructSpecialCondition ? false : fieldObj.required === 'T';
  const otherLength = fieldObj.radioButton?.find(oqe => oqe.oqeOption === "Other")?.textFieldLength
  // console.log("RADIO OBJECT", fieldObj)

  if (!isRequired) optionsList?.unshift('');

  useEffect(()=>{
    if(fieldObj.value && !optionsList?.includes(fieldObj.value)){

      //CGOLD-2500 Put in to handle special case for QA/NQC NDT INSPECTION where the previous MDD selection does not exactly match with radio options because the (MT) or (PT) parts were removed on DXC side.
      //e.g. MDD-02116 is the value so MDD-02116(MT) radio option must be selected.  This is different than the Other special cases where nothing matches the radio options.
      const specialRadioSelection = optionsList.filter((option) => option.startsWith(fieldObj.value))

      if(specialRadioSelection[0]){
        onChange(fieldObj.labelName, specialRadioSelection[0]);
      }else{
        onChange(fieldObj.labelName, "Other", fieldObj.value);
      }

    }
  }, [])

    //Added for CGOLDM-2499 to clear out payload oqe values when the parent conditional OQE is set to anything other than "Y"
    useEffect(()=>{
      if(isRequiredSpecialStructural){
        fieldObj.required = getSpecialStructuralRequiredState(fieldObj);
        fieldObj.value === "" && onChange(fieldObj.labelName, ""); //CGOLDM-2500 Added the check for empty value for 2nd part of Taper Inspection where values are returned and should not be blanked out.
      }
      else if(isNotRequiredStructSpecialCondition){
        fieldObj.required = getSpecialStructuralNotRequiredState(fieldObj);
        fieldObj.value === "" && onChange(fieldObj.labelName, "");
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

