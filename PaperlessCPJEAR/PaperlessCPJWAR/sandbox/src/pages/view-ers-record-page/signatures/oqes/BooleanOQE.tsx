import React from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { FormControl, FormControlLabel, FormHelperText, FormLabel, Radio, RadioGroup, Typography } from '@mui/material';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';
import { PROCESS_TYPES } from '../../../../constants/Strings';
import { ErrorType, LastEventTriggeredType } from '../SignRoutingStepDrawer';
import { JSONObject, getParentOQE } from './additionalRequirements';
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
}: BooleanOQEProps) {
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe) || disableComponent, [oqes, disableComponent]);
  const additionalReqsObj = fieldObj.additionalRequirements ? JSON.parse(fieldObj.additionalRequirements) : null;
  const isOQEConditional = getParentOQE(fieldObj.additionalRequirements) && isOqeRequired(fieldObj);
  const error = errors[fieldObj.oqe];

  // const getChildOQE = () => {
  //   // console.log("RUnning Use EFFECT " + id );

  //   let childOQEs: string[] = [];

  //   const attGroups = additionalReqsObj && additionalReqsObj.attributeGroups;
  //   attGroups &&
  //     attGroups.map((ag: JSONObject) => {
  //       if (ag.childOQES as JSONArray) {
  //         const copy = [...(ag.childOQES as JSONArray)];
  //         copy?.map((childOQE) => {
  //           childOQEs.push(childOQE as string);
  //         });
  //       }
  //     });
  //   return childOQEs;
  // };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (processType === PROCESS_TYPES.P1 && fieldObj.oqe === 'SHOT_QUAL_SAT') {
      if (value === 'YES') {
        console.log('Activating RT Viewer Stations');
        setDisableCollections(false);
      } else {
        console.log('Deactivati RT Viewer Stations');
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
          if (i === id) {
            //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map
            setParentOQEsValues(new Map(parentOQEsValues.set(id, e.target.value)));
            setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, e.target.value)));
          }
        }
      }
    }

    // We need to do hide/showing based on values for rt kick corrected radio buttons, set those values here
    if (id === 'BLEND_REQUIRED' || id === 'BASE_MAT_INDICATION_NOT_FOUND') {
      setRtKickCorrectedOqeValues(new Map(parentOQEsValues.set(id, e.target.value)));
    }

    onChange(fieldObj.oqe, e.target.value);
    setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));
  };

  React.useEffect(() => {
    if (defaultValues.has(id)) {
      onChange(fieldObj.oqe, defaultValues.get(id));
      setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));

      const map = new Map(defaultValues);
      map.delete(id);
      setDefaultValues(new Map(map));
    }
  }, [defaultValues.size]);

  React.useEffect(() => {
    if (fieldObj?.value === undefined && !defaultValues.has(id)) {
      onChange(fieldObj.oqe, 'NO');
      setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));
    }
  }, [fieldObj, defaultValues.size]);

  //TODO MAKE sure to fix the "WORK_PERFORMED_TODAY" OQE after swaping from dropdown to boolean type

  return (
    <FormControl sx={{ marginBottom: '1rem' }} disabled={isDisabled} error={!!error}>
      <FormLabel sx ={{marginTop:'1rem'}} component={'div'}>
        <Typography color='textPrimary' variant='subtitle1'>{`${fieldObj.oqeDisplayname}${isRequired ? ' *' : ''}`}</Typography>
      </FormLabel>
      {(error  || isOQEConditional)? <FormHelperText error ={!!error}  sx={{ marginLeft: '0' }}>{error ? error : isOQEConditional ? 'Conditionally required' : ' '}</FormHelperText> : null}
      <RadioGroup value={fieldObj.value || 'NO'} defaultValue={defaultValues.get(fieldObj.oqe) || 'NO'} onChange={handleChange}>
        <FormControlLabel value='NO' control={<Radio />} label='NO' />
        <FormControlLabel value='YES' control={<Radio />} label='YES' />
      </RadioGroup>
    </FormControl>
  );
}
