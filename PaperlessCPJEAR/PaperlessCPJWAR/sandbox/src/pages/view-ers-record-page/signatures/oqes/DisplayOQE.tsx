import React, {useContext} from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { TextField } from '@mui/material';
import {ThemeProviderContext} from "@d604/origin-ui";
import {isOqeDisabledBasedOnOtherOqes, isOqeRequired} from "../utils";
import usePrevious from "../../../../custom-hooks/usePrevious";
import {getParentOQE} from "./additionalRequirements";
import dayjs from "dayjs";
import {LastOQETriggeredType} from "../SignRoutingStepDrawer";
import {PROCESS_TYPES} from "../../../../constants/Strings";

interface DisplayOQEProps {
  fieldObj: RoutingTypeOqe;
  id: string;
  previousOQEValue:string|undefined;
  defaultValues: Map<string, string>;
  lastOQETriggered: React.MutableRefObject<LastOQETriggeredType | undefined>;
  onChange: (key: string, value: any) => void;
  setDefaultValues: (map: Map<string, string>) => void;
  numberOfLayers: number
  processType: string
}

export default function DisplayOQE({ fieldObj, defaultValues, previousOQEValue, id, onChange, lastOQETriggered, setDefaultValues, numberOfLayers, processType }: DisplayOQEProps) {

  const isRequired = isOqeRequired(fieldObj);
  const prevPreviousOQEValue = usePrevious(previousOQEValue);
  const oqeDefaultValue =  defaultValues.get(id);

  const isOQEConditional = getParentOQE(fieldObj.additionalRequirements) && isOqeRequired(fieldObj);

  const helperText = fieldObj?.additionalRequirements ? JSON.parse(fieldObj?.additionalRequirements)?.helperText : null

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
    } else if (typeof oqeDefaultValue === 'string' && prevPreviousOQEValue === previousOQEValue) {
      // console.log(`Setting default values for ${id} Value: ${defaultValues.get(id)} `);
      onChange(fieldObj.oqe, defaultValues.get(id));

      const map = new Map(defaultValues);
      map.delete(id);
      setDefaultValues(new Map(map));
    }
  }, [oqeDefaultValue]);

  React.useEffect(()=>{
    if(!previousOQEValue){
      if(processType === PROCESS_TYPES.LEADL3 && fieldObj.oqe=== "NUMBER_OF_LAYERS" && fieldObj.value === undefined){
        onChange(id, numberOfLayers)
      }
      return
    }

    if(fieldObj?.value === undefined ){
      onChange(id, previousOQEValue);
    }

  },[previousOQEValue, fieldObj])

  return (
    <TextField
      autoComplete='off'
      helperText={helperText ? helperText : ' '}
      variant='filled'
      value={fieldObj.value}
      key={fieldObj.oqe}
      disabled
      fullWidth
      required={isRequired}
      inputProps={{ maxLength: fieldObj.maxLength, style: { textTransform: 'uppercase' } }}
      maxRows={fieldObj.maxLength > 25 ? 2 : 1}
      multiline
      label={fieldObj.oqeDisplayname}
      InputLabelProps={{ shrink: true }}
    />
  );
}
