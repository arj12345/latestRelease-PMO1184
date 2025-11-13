import React, {useContext} from 'react';
import {RoutingTypeOqe} from '../../../../model';
import dayjs, {Dayjs} from 'dayjs';
import {Button, TextField, Typography} from '@mui/material';
import {DesktopDatePicker, LocalizationProvider, MobileDatePicker} from '@mui/x-date-pickers';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import {isOqeDisabledBasedOnOtherOqes, isOqeRequired} from '../utils';
import {getParentOQE, JSONObject} from './additionalRequirements';
import {ErrorType, LastOQETriggeredType} from '../SignRoutingStepDrawer';
import usePrevious from '../../../../custom-hooks/usePrevious';
import Collapse from "@mui/material/Collapse";
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import {ThemeProviderContext} from '@d604/origin-ui';

interface TextFieldOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  parentOQEsValues: Map<string, string>;
  setParentOQEsValues: (map: Map<string, string>) => void;
  parentOQEsWithJSON: React.MutableRefObject<Map<string, JSONObject>>;
  defaultValues: Map<string, string>;
  setDefaultValues: (map: Map<string, string>) => void;
  parentOQEsDefaults: Map<string, string>;
  lastOQETriggered: React.MutableRefObject<LastOQETriggeredType | undefined>;
  setParentOQEsDefaults: (map: Map<string, string>) => void;
  onChange: (key: string, value: any) => void;
  id: string;
  disableComponent: boolean;
  oqeRequiredBool: boolean;
  errors: ErrorType;
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>;
  previousOQEValue:string|undefined;
  isValidating: boolean
}

export default function TextFieldOQE({
  fieldObj,
  oqes,
  onChange,
  parentOQEsValues,
  setParentOQEsValues,
  parentOQEsWithJSON,
  defaultValues,
  setDefaultValues,
  parentOQEsDefaults,
  setParentOQEsDefaults,
  lastOQETriggered,
  id,
  disableComponent,
  oqeRequiredBool,
  errors,
  setErrors,
  previousOQEValue,
  isValidating
}: TextFieldOQEProps) {
  const {isMobile} = useContext(ThemeProviderContext)
  const isRequired = disableComponent ? false : isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe) || disableComponent, [oqes, disableComponent]);
  const error = errors[fieldObj.oqe]?.length<=24 ? errors[fieldObj.oqe] : null;
  const longError = errors[fieldObj.oqe]?.length>24 ? errors[fieldObj.oqe] : null;
  const prevPreviousOQEValue = usePrevious(previousOQEValue);
  const oqeDefaultValue =  defaultValues.get(id);

  const isOQEConditional = getParentOQE(fieldObj.additionalRequirements) && isOqeRequired(fieldObj);
  const additionalReqsObj = fieldObj.additionalRequirements ? JSON.parse(fieldObj.additionalRequirements) : null;

  const helperText = fieldObj?.additionalRequirements ? JSON.parse(fieldObj?.additionalRequirements)?.helperText : null
  const today = dayjs()
  const tenYearsAgo = today.subtract(10, 'year')

  function handleInputChange(value: string) {
    setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));
    onChange(fieldObj.oqe, value);
 
    if (parentOQEsWithJSON) {
      if (parentOQEsWithJSON.current.size > 0) {
        const keys = parentOQEsWithJSON.current.keys();
        let i;
        for (i of keys) {
            if (i === id) {
              //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map
              setParentOQEsValues(new Map(parentOQEsValues.set(id, value)));
              setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, value)));
            }
        }
      }
    }
  }

  function handleDateChange(newValue: Dayjs | null) {
    setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));
    onChange(fieldObj.oqe, newValue);
  }

  React.useEffect(() => {
      if (typeof oqeDefaultValue === 'string' && prevPreviousOQEValue === previousOQEValue) {
      // console.log(`Setting default values for ${id} Value: ${defaultValues.get(id)} `);
      onChange(fieldObj.oqe, defaultValues.get(id));

      const map = new Map(defaultValues);
      map.delete(id);
      setDefaultValues(new Map(map));
    }
  }, [oqeDefaultValue, defaultValues.size]);


  // Commented this out so that the DATE field would not default to todays date, want to leave it blank so user has to input value
  // React.useEffect(()=>{
  //   if(fieldObj.displayType2 === 'DATE'&& fieldObj?.value === undefined){
  //     handleDateChange(dayjs())
  //   }
  // },[fieldObj])

  React.useEffect(()=>{
    if(!previousOQEValue) return;

   
    // console.log(previousOQEValue,'previousOQEValue')

    if(fieldObj.displayType2 === 'DATE' && fieldObj?.value === undefined){
      handleDateChange(dayjs(previousOQEValue))
    }
    if(fieldObj.displayType2 !== 'DATE' && fieldObj?.value === undefined ){
      handleInputChange(previousOQEValue);
    }

  },[previousOQEValue, fieldObj])


  React.useEffect(()=>{
    if(isDisabled && isOQEConditional && !!fieldObj.value){
      onChange(fieldObj.oqe, defaultValues.get(id)||'');
    }
  },[isDisabled, isOQEConditional])
  // React.useEffect(() => {
  //   collectionCount&&console.log(collectionCount)

  //   let genericID = id;

  //   if (collectionCount > 0) {
  //     // const idSplit = id.split("_");
  //     // genericID = idSplit&&idSplit[0].trim();

  //     if (defaultValues.has(originalID)) {
  //       setTextFieldValue(defaultValues.get(originalID))

  //       const map = new Map(defaultValues)
  //       map.delete(originalID)
  //       setDefaultValues(new Map(map))

  //     }
  //   }
  // }, [defaultValues.size]);

  return (
    <>
      {fieldObj.displayType2 === 'DATE' ? (
        isMobile ? (
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <MobileDatePicker
              key={fieldObj.oqe}
              disabled={isDisabled || isValidating}
              label={fieldObj.oqeDisplayname}
              inputFormat='DD-MMM-YYYY'
              value={fieldObj.value || null}
              maxDate={today}
              minDate={tenYearsAgo}
              onChange={handleDateChange}
              renderInput={(params) => (
                <TextField
                  fullWidth
                  {...params}
                  inputProps={{...params.inputProps, readOnly: true}}
                  autoComplete='off'
                  error={!!error}
                  helperText={error ? error : isOQEConditional ? 'Conditionally required' : helperText ? helperText : ' '}
                  variant='filled'
                  required={isRequired}
                />
              )}
            />
          </LocalizationProvider>
        ) : (
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDatePicker
              key={fieldObj.oqe}
              disabled={isDisabled || isValidating}
              label={fieldObj.oqeDisplayname}
              inputFormat='DD-MMM-YYYY'
              value={fieldObj.value || null}
              maxDate={today}
              minDate={tenYearsAgo}
              onChange={handleDateChange}
              renderInput={(params) => (
                  <TextField
                      fullWidth
                      {...params}
                      inputProps={{...params.inputProps, readOnly: true}}
                      autoComplete='off'
                      error={!!error}
                      helperText={error ? error : isOQEConditional ? 'Conditionally required' : helperText ? helperText : ' '}
                      variant='filled'
                      required={isRequired}
                  />
              )}
            />
          </LocalizationProvider>
        )
      ) : (
        <TextField
          autoComplete='off'
          helperText={error ? error : isOQEConditional ? 'Conditionally required' : helperText ? helperText : ' '}
          error={!!error || !!longError}
          variant='filled'
          value={fieldObj.value || ''}
          key={fieldObj.oqe}
          //TODO make sure to grab disabled from additionalRequirements json string
          disabled={isDisabled || isValidating}
          inputProps={{ maxLength: fieldObj.maxLength}}
          // inputProps={{ maxLength: fieldObj.maxLength, style: { textTransform: 'uppercase' } }}
          //maxRows={fieldObj.maxLength > 25 ? 2 : 1}
          //multiline
          fullWidth
          onChange={(e)=>handleInputChange(e.target.value)}
          required={isRequired}
          label={fieldObj.oqeDisplayname}
        />
      )}
      <Collapse in={!!longError}>
        <div style={{display:'flex', marginTop:'.5rem', marginBottom:'1.5rem', alignItems:'center', textAlign:'left', gap:'.5rem'}}>
          <ErrorOutlineIcon color='error' />
          <Typography component={'div'}  variant='caption' color={'textSecondary'} ><i>{longError||''}</i></Typography>
        </div>
      </Collapse>
    </>
  );
}
