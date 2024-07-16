import React from 'react';
import {RoutingTypeOqe, ValidateMultipleSignersResponse} from '../../../../model';
import { FormControl, FormControlLabel, FormHelperText, FormLabel, Radio, RadioGroup, Typography } from '@mui/material';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';
import { PROCESS_TYPES } from '../../../../constants/Strings';
import { ErrorType, LastEventTriggeredType } from '../SignRoutingStepDrawer';
import { JSONArray, JSONObject, getParentOQE } from './additionalRequirements';
import usePrevious from '../../../../custom-hooks/usePrevious';
import Collapse from "@mui/material/Collapse";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import {useSelector} from "react-redux";
import {RootState} from "../../../../redux/store";
import {selectValidateMultipleSignersRequest} from "../../../../redux/selectors";
// import { JSONArray, JSONArray, JSONObject } from './additionalRequirements';

interface BooleanOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
  disableComponent: boolean;
  oqeRequiredString: string;
  defaultValues: Map<string, string>;
  id: string;
  setDefaultValues: (map: Map<string, string>) => void;
  processType: string;
  setDisableCollections: (val: boolean) => void;
  lastEventTriggered: React.MutableRefObject<LastEventTriggeredType>;
  errors: ErrorType;
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>;
  parentOQEsValues: Map<string, string>;
  setParentOQEsValues: (map: Map<string, string>) => void;
  parentOQEsWithJSON: React.MutableRefObject<Map<string, JSONObject>>;
  setParentOQEsDefaults: (map: Map<string, string>) => void;
  parentOQEsDefaults: Map<string, string>;
  setRtKickCorrectedOqeValues: (map: Map<string, string>) => void;
  previousOQEValue:string|undefined;
  multipleSignersData: ValidateMultipleSignersResponse | null,
  isValidating: boolean
}

export default function BooleanOQE({
  fieldObj,
  oqes,
  onChange,
  disableComponent,
  oqeRequiredString,
  defaultValues = new Map(),
  setDisableCollections,
  parentOQEsValues,
  id,
  setDefaultValues,
  setParentOQEsValues,
  processType,
  lastEventTriggered,
  errors,
  parentOQEsWithJSON,
  setErrors,
  setParentOQEsDefaults,
  parentOQEsDefaults,
  setRtKickCorrectedOqeValues,
  previousOQEValue,
  multipleSignersData,
    isValidating
}: BooleanOQEProps) {
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe) || disableComponent, [oqes, disableComponent]);
  const additionalReqsObj = fieldObj.additionalRequirements ? JSON.parse(fieldObj.additionalRequirements) : null;
  const isOQEConditional = getParentOQE(fieldObj.additionalRequirements) && isOqeRequired(fieldObj);
  const error = errors[fieldObj.oqe]?.length<=24 ? errors[fieldObj.oqe] : null;
  const longError = errors[fieldObj.oqe]?.length>24 ? errors[fieldObj.oqe] : null;
  const prevPreviousOQEValue = usePrevious(previousOQEValue);
  const oqeDefaultValue =  defaultValues.get(id);
  const helperText = fieldObj?.additionalRequirements ? JSON.parse(fieldObj?.additionalRequirements)?.helperText : null
  const optionsList = getBooleanOptionsList()

  function getBooleanOptionsList() {
    if(fieldObj?.dropdownList){
      return fieldObj?.dropdownList?.split(',').map((item) => item.trim()) || []
    }
    else if(fieldObj?.oqe === "BADGE_SIGNING_FOR"){ //if you are a super user get the list of possible badges to select on LEAD RTI routings (BURN JS RTI, CAULK JS RTI,PIP TRADE RTI)
      return multipleSignersData?.badges || []
    }
    else{
      return ['NO','YES']
    }
  }

  const getChildOQE = () => {
    // console.log("RUnning Use EFFECT " + id );

    let childOQEs: string[] = [];

    const attGroups = additionalReqsObj && additionalReqsObj.attributeGroups;
    attGroups &&
      attGroups?.forEach((ag: JSONObject) => {
        if (ag.childOQES as JSONArray) {
          const copy = [...(ag.childOQES as JSONArray)];
          copy?.map((childOQE) => {
            childOQEs.push(childOQE as string);
          });
        }
      });
    return childOQEs;
  };

  const isParentOqe = getChildOQE().length > 0;

  const handleChange = (value: string) => {

    if (processType === PROCESS_TYPES.P1 && fieldObj.oqe === 'SHOT_QUAL_SAT') {
      if (value === 'YES') {
        // console.log('Activating RT Viewer Stations');
        setDisableCollections(false);
      } else {
        // console.log('Deactivati RT Viewer Stations');
        setDisableCollections(true);
      }
    }

    // if (lastEventTriggered ){
    //   lastEventTriggered.current =  { collectionCount: collectionCount, eventObject: event.target };
    // }

    // if (lastOQETriggered) {
    //   const childOQEs = getChildOQE();

    //   lastOQETriggered.current = {
    //     id: id,
    //     displayType: 'BOOLEAN',
    //     selection: value,
    //     children: childOQEs,
    //   };
    // }

    // setRadioSelectionValue(value);

    if (parentOQEsWithJSON) {
      if (parentOQEsWithJSON.current.size > 0) {
        const keys = parentOQEsWithJSON.current.keys();
        let i;
        for (i of keys) {
          // if it is part of a collection we need to strip off the counter before comparing, and use i to set the value instead of id
            if (i === id) {
              //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map
              setParentOQEsValues(new Map(parentOQEsValues.set(id, value)));
              setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, value)));
            }
        }
      }
    }

    // We need to do hide/showing based on values for rt kick corrected radio buttons, set those values here
    if (id === 'BLEND_REQUIRED' || id === 'BASE_MAT_INDICATION_NOT_FOUND') {
      setRtKickCorrectedOqeValues(new Map(parentOQEsValues.set(id, value)));
    }

    onChange(fieldObj.oqe, value);
    setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));
  };

  React.useEffect(()=>{
    if(previousOQEValue === null || previousOQEValue === undefined) return;

    if(fieldObj?.value === undefined){
      handleChange(previousOQEValue);
    }

  },[previousOQEValue, fieldObj])

  React.useEffect(() => {
//debugger
    if (typeof oqeDefaultValue === 'string' && prevPreviousOQEValue === previousOQEValue) {
      //TODO oqe default was overwriting corrective sign previous value, was also causing child oqe to not be disabled. This change fixes that but may need to looked at again in future
      if(previousOQEValue && (previousOQEValue !== oqeDefaultValue)){
        handleChange(previousOQEValue)
        return
      }
      onChange(fieldObj.oqe, oqeDefaultValue);
      setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));

      const map = new Map(defaultValues);
      map.delete(id);
      setDefaultValues(new Map(map));
    }
  }, [oqeDefaultValue, defaultValues.size]);

  React.useEffect(() => {

    if (fieldObj?.value === undefined && !oqeDefaultValue && !previousOQEValue) {
      // if we have an optionslist and no values are "NO" default to first value
      if(optionsList && !optionsList.find((item) => item === "NO")){
        onChange(fieldObj.oqe, optionsList[0])
      }
      else{
        onChange(fieldObj.oqe, 'NO');
      }
      setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));
    }
  }, [fieldObj, oqeDefaultValue]);

  return (
      <>
    <FormControl sx={{ marginBottom: '1rem' }} disabled={isDisabled || isValidating} error={!!error || !!longError}>
      <FormLabel sx ={{marginTop:'1rem'}} component={'div'}>
        <Typography color='textPrimary' variant='subtitle1'>{`${fieldObj.oqeDisplayname}${isRequired ? ' *' : ''}`}</Typography>
      </FormLabel>
      {(error  || isOQEConditional)? <FormHelperText error ={!!error}  sx={{ marginLeft: '0' }}>{error ? error : isOQEConditional ? 'Conditionally required' : helperText ? helperText : ' '}</FormHelperText> : null}
      <RadioGroup value={fieldObj.value || 'NO'} defaultValue={previousOQEValue || defaultValues.get(fieldObj.oqe) || 'NO'} onChange={(e)=>handleChange(e.target.value)}>
        {optionsList.map((option) => {
          return <FormControlLabel value={option} control={<Radio />} label={option} />

        })}

      </RadioGroup>
    </FormControl>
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
