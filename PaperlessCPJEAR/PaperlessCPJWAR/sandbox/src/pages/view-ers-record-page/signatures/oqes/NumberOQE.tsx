import React, {ChangeEvent} from 'react';
import {RoutingTypeOqe} from '../../../../model';
import {TextField, Typography} from '@mui/material';
import {isOqeDisabledBasedOnOtherOqes, isOqeRequired} from '../utils';
import {isNumber} from '../../../../utils/Strings';
import {ErrorType, LastOQETriggeredType} from '../SignRoutingStepDrawer';
import {getParentOQE} from './additionalRequirements';
import Collapse from "@mui/material/Collapse";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

interface NumberOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
  disableComponent: boolean;
  oqeRequiredBool: boolean;
  errors: ErrorType;
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>;
  id: string;
  setCurrentWeldCountValue: (value: string) => void;
  parentOQEsDefaults: Map<string, string>;
  lastOQETriggered: React.MutableRefObject<LastOQETriggeredType | undefined>;
  setParentOQEsDefaults: (map: Map<string, string>) => void;
  defaultValues: Map<string, string>;
  setDefaultValues: (map: Map<string, string>) => void;
  previousOQEValue:string|undefined;
}

export default function NumberOQE({
  fieldObj,
  oqes,
  onChange,
  disableComponent,
  oqeRequiredBool,
  errors,
  setErrors,
  setCurrentWeldCountValue,
  id,
  parentOQEsDefaults,
  setParentOQEsDefaults,
  lastOQETriggered,
  defaultValues,
  setDefaultValues,
  previousOQEValue
}: NumberOQEProps) {
  const isRequired = disableComponent ? false : isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe) || disableComponent, [oqes]);
  const error = errors[fieldObj.oqe]?.length <= 24 ? errors[fieldObj.oqe] : null;
  const longError = errors[fieldObj.oqe]?.length > 24 ? errors[fieldObj.oqe] : null;
  const isOQEConditional = getParentOQE(fieldObj.additionalRequirements) && isOqeRequired(fieldObj);
  const additionalRequirementsObject = fieldObj.additionalRequirements? JSON.parse(fieldObj.additionalRequirements): null;
  const helperText = fieldObj?.additionalRequirements ? JSON.parse(fieldObj?.additionalRequirements)?.helperText : null


  React.useEffect(()=>{
    if(!previousOQEValue) return;

    if(fieldObj?.value === undefined){
      onChange(fieldObj.oqe, previousOQEValue);
    }

  },[previousOQEValue, fieldObj])

  React.useEffect(()=>{
    if(isDisabled && isOQEConditional && !!fieldObj.value){
      onChange(fieldObj.oqe, defaultValues.get(id)||'');
    }
  },[isDisabled, isOQEConditional])

  function handleInputChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    let isValid = true;
    if (e.target.value === "/") {
      isValid = false;
    }
    if (e.target.value.indexOf(" ") >= 0 && e.target.value.includes(".")) {
      isValid = false;
    }
    if (additionalRequirementsObject) {
      const {allowNegative} = additionalRequirementsObject;
      if (!allowNegative && e.target.value.includes("-")) {
        isValid = false;
      }
    }
    if (e.target.value.indexOf(" ") >= 0 && !e.target.value.includes(".")) {
      const fractionParts = e.target.value.split(" ");
      const [number, fraction] = fractionParts;
      const numberOfSpaces = e.target.value.length - number.length - fraction.length;
      if (fractionParts.length > 2 || numberOfSpaces !== 1 || !isNumber(number)) {
        isValid = false;
      }
      if (fraction?.length > 0 && fractionParts.length < 3) {
        if (fraction.includes("/")) {
          const fractionParts = fraction.split("/");
          const [numerator, denominator] = fractionParts;
          if (fractionParts.length > 2) {
            isValid = false;
          }
          if (fraction === "/") {
            isValid = false;
          }
          if (numerator.includes(".") || !isNumber(numerator)) {
            isValid = false;
          }
          if (denominator.length > 0) {
            if (denominator.includes(".") || !isNumber(denominator)) {
              isValid = false;
            }
          }
        } else {
          if (fraction.includes(".") || !isNumber(fraction)) {
            isValid = false;
          }
        }
      }
    }
    else if (isNumber(e.target.value)) {
      if (additionalRequirementsObject) {
        const {maxCharsBeforeDecimal, maxCharsAfterDecimal} = additionalRequirementsObject;
        if (maxCharsBeforeDecimal && maxCharsAfterDecimal) {
          const maximumNumberOfDigits = maxCharsBeforeDecimal + 1 + maxCharsAfterDecimal;
          const afterDecimalString = e.target.value.split(".")[1];
          if (e.target.value.length > maxCharsBeforeDecimal) {
            if (!e.target.value.includes(".")) {
              isValid = false;
            }
          }
          if (e.target.value.length > maximumNumberOfDigits) {
            isValid = false;
          }
          if (e.target.value.includes(".") && afterDecimalString.length > maxCharsAfterDecimal) {
            isValid = false;
          }
        }
      }
    }

    if (id === 'WELDER_COUNT') {
      setCurrentWeldCountValue(e.target.value);
    } else {
      isValid && onChange(fieldObj.oqe, e.target.value);
    }

    setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));
  }

  React.useEffect(() => {
    if (lastOQETriggered && lastOQETriggered.current && lastOQETriggered.current.children && defaultValues.has(id)) {
      lastOQETriggered.current.children.map((childOfLastOQEEvent, index) => {
        // if(index === 1){console.log(`All Default Values` + JSON.stringify(defaultValues))}
        if (childOfLastOQEEvent === id) {
          // console.log(`Setting default values for ${id} Value: ${defaultValues.get(id)} `);
          onChange(fieldObj.oqe, defaultValues.get(id));

          const map = new Map(defaultValues);
          map.delete(id);
          setDefaultValues(new Map(map));
        }
      });
    } else if (defaultValues.has(id)) {
      // console.log(`Setting default values for ${id} Value: ${defaultValues.get(id)} `);
      onChange(fieldObj.oqe, defaultValues.get(id));

      const map = new Map(defaultValues);
      map.delete(id);
      setDefaultValues(new Map(map));
    }
  }, [defaultValues.size]);

  if (fieldObj.displayType2 === 'DECIMAL') {
    //TODO
    // if this is decimal do we need to return Textfiled with unique specification
  }

  function getHelperText() {
    if (error) {
      return error;
    }

    if (additionalRequirementsObject) {
      const {maxCharsBeforeDecimal, maxCharsAfterDecimal} = additionalRequirementsObject;
      if (maxCharsBeforeDecimal && maxCharsAfterDecimal) {
        return `Max of ${maxCharsAfterDecimal} characters after the decimal`;
      }
    }

    return isOQEConditional ? "Conditionally required" : helperText ? helperText : ' ';
  }

  return (
      <>
    <TextField
      autoComplete='off'
      helperText={getHelperText()}
      error={!!error}
      fullWidth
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
  <Collapse in={!!longError}>
    <div style={{
      display: 'flex',
      marginTop: '.5rem',
      marginBottom: '1.5rem',
      alignItems: 'center',
      textAlign: 'left',
      gap: '.5rem'
    }}>
      <ErrorOutlineIcon color='error'/>
      <Typography component={'div'} variant='caption'
                  color={'textSecondary'}><i>{longError || ''}</i></Typography>
    </div>
  </Collapse>
      </>
  );

}
