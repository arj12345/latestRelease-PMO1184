import React, { useEffect } from 'react';
import { TextField } from '@mui/material';
import { OqeField } from '../../../../../model/ers/ErsSignoff';
import { isStructuralOqeDisabledBasedOnOtherOqes, isStructuralOqeDisabledBasedOnConditionalAnswers  } from '../../utils';

interface StringOQEProps {
  fieldObj: OqeField;
  onChange: (key: string, value: any) => void;
  oqes: OqeField[];
}

export default React.memo(function StringOQE({ fieldObj, onChange, oqes }: StringOQEProps) {
  const isNumber = fieldObj.type.toUpperCase() === 'NUMBER' ||  fieldObj.correctionFactor === 'T' || parseInt(fieldObj.precision) > 0 || fieldObj.roundValue === 'T';
  const isDisabled = React.useMemo(() => isStructuralOqeDisabledBasedOnOtherOqes(oqes, fieldObj.legacyName) || fieldObj.readOnly === 'Y', [oqes]);

  //CGOLDM-2499 - Details listed out in comments of the function.
  const isDisabledConditional = React.useMemo(() => isStructuralOqeDisabledBasedOnConditionalAnswers(oqes, fieldObj.legacyName), [oqes]);

  //Added for CGOLDM-2499 to clear out payload oqe values when the parent conditional OQE is set to anything other than "Y"
  useEffect(()=>{

    if(isDisabledConditional){
      onChange(fieldObj.labelName, "");
    }

  }, [isDisabledConditional])

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    if (isNumber) {
      const percision = fieldObj.precision 
      const reg = new RegExp("^-?\\d*(\\.\\d{0," + percision + "})?$");

      if (!reg.test(e.target.value) && !(e.target.value.length === 0)) {
          return;
      }
    }
        onChange(fieldObj.labelName, e.target.value);
      }

  return (
    <TextField
      autoComplete='off'
      helperText=' '
      variant='filled'
      value={fieldObj.value}
            key={fieldObj.sequence}
      disabled={isDisabled || isDisabledConditional}
      inputProps={{ maxLength: fieldObj.length, style: { textTransform: 'uppercase' } }}
      //maxRows={parseInt(fieldObj.length) > 25 ? 2 : 1}
      //multiline
      onChange={handleInputChange}
      required={isDisabledConditional ? false : fieldObj.required === 'T'}
      label={fieldObj.labelName}
    />
  );
});
