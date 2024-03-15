import React from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { Autocomplete, TextField } from '@mui/material';
import { SpecialConditionsP1Type, isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';
import { JSONArray, JSONObject, getParentOQE } from './additionalRequirements';
import { Condition, ErrorType, LastOQETriggeredType } from '../SignRoutingStepDrawer';
import { COMMENT_REQ_TYPE_ENTRY, COMMENT_REQ_TYPE_SELECT, CONDITION_TYPE_APPEND, CONDITION_TYPE_FILTER, CONDITION_TYPE_REPLACE, LIST_ITEM_DELIMITER } from '../../../../constants/Strings';

interface DropDownOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
  freeSolo?: boolean;
  parentOQEsValues: Map<string, string>;
  setParentOQEsValues: (map: Map<string, string>) => void;
  parentOQEsWithJSON: React.MutableRefObject<Map<string, JSONObject>>;
  defaultValues: Map<string, string>;
  setDefaultValues: (map: Map<string, string>) => void;
  parentOQEsDefaults: Map<string, string>;
  lastOQETriggered: React.MutableRefObject<LastOQETriggeredType | undefined>;
  setParentOQEsDefaults: (map: Map<string, string>) => void;
  id: string;
  setCheckForKickReasonOther: (value: string) => void;
  leadTrade: string;
  specialConditions: SpecialConditionsP1Type;
  disableComponent: boolean;
  oqeRequiredBool: boolean;
  oqeRequiredString: string;
  errors:ErrorType;
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>
}

export default function DropDownOQE({
  fieldObj,
  oqes,
  onChange,
  freeSolo,
  parentOQEsValues,
  setParentOQEsValues,
  parentOQEsWithJSON,
  defaultValues,
  setDefaultValues,
  parentOQEsDefaults,
  lastOQETriggered,
  setParentOQEsDefaults,
  setCheckForKickReasonOther,
  id,
  leadTrade,
  specialConditions,
  oqeRequiredBool,
  disableComponent,
  oqeRequiredString,
  errors,
  setErrors,
}: DropDownOQEProps) {
  const isRequired = disableComponent ? false : isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe) || disableComponent, [oqes, disableComponent]);
  let optionsList =
    id === 'LOCATION' ? (checkForFitLocation(leadTrade) ? fieldObj.dropdownList.replace(',NNS', '').split(',') || [] : fieldObj.dropdownList.split(',')) : fieldObj.dropdownList.split(',');
  const error = errors[fieldObj.oqe]
  //TODO do we woant to enable error on required oqes ask Sean
  const [inputValue, setInputValue] = React.useState('');

  const additionalReqsObj = fieldObj.additionalRequirements ? JSON.parse(fieldObj.additionalRequirements) : null;
  const isOQEConditional = getParentOQE(fieldObj.additionalRequirements) && isOqeRequired(fieldObj);


  React.useEffect(()=>{
    if(isDisabled && isOQEConditional && !!fieldObj.value){
      onChange(fieldObj.oqe, defaultValues.get(id)||'');
    }
  },[isDisabled, isOQEConditional])

  const handleCommentRequired = (newVal: string) => {
    let commentRequired = false;

    if (newVal && additionalReqsObj && additionalReqsObj.commentReqs) {
      let type = additionalReqsObj.commentReqs.type.trim();
      let selectedVal = newVal.trim();

      if (type === COMMENT_REQ_TYPE_ENTRY) {
        //Comment required for any no-empty value other than the set list vals
        if (selectedVal) {
          commentRequired = true;
          let listValues = [...optionsList];

          for (let listVal of listValues) {
            if (listVal.trim() == selectedVal) {
              commentRequired = false;
              break;
            }
          }
        }
      } else if (type === COMMENT_REQ_TYPE_SELECT) {
        //Comment required if configured list of vals contains selected val

        for (let value of additionalReqsObj.commentReqs.values) {
          if (value.trim() == selectedVal) {
            commentRequired = true;
            break;
          }
        }
      }
    }
  };

  React.useEffect(() => {
    //Handle conditional modification of the list of options presented to the user
    if (additionalReqsObj && additionalReqsObj.conditions && additionalReqsObj.conditions.length > 0) {
      //Functions containing the logic for whether or not a condition applies
      const conditionFunctions: { [key: string]: () => boolean } = {
        Test_Condition_Function_True: () => {
          return true;
        },

        Test_Condition_Function_False: () => {
          return false;
        },

        RootNDT_NDTType_Opto: () => {
          return specialConditions.opto();
        },

        All_NDTProcedure_HasNDTType: () => {
          return parentOQEsValues.has('NDT_TYPE');
        },
      };

      //Functions containing the logic for filtering the dropdown list values in filter cases
      //Input and output should both be an array of strings
      const filterFunctions: { [key: string]: (values?: string[]) => string[] } = {
        Test_Filter_Function_1: () => {
          return ['A', 'B', 'C'];
        },
        Test_Filter_Function_2: (values: string[] | undefined) => {
          values?.shift();
          values?.pop();
          return values || [];
        },

        All_NDTProcedure_FilterByNDTType: (values: string[] | undefined) => {
          let filteredValues: string[] = [];
          let ndtType = parentOQEsValues.get('NDT_TYPE')?.trim();

          if (ndtType && additionalReqsObj && additionalReqsObj.listItemsAdditionalData) {
            values?.forEach((val) => {
              val = val.trim();

              for (let itemData of additionalReqsObj.listItemsAdditionalData) {
                if (val === itemData.name.trim()) {
                  if (ndtType === itemData.ndtType.trim()) {
                    filteredValues.push(val);
                  }

                  break;
                }
              }
            });
          }

          return filteredValues;
        },
      };

      additionalReqsObj.conditions.forEach((condition: Condition) => {
        try {
          if (!condition.condition) throw 'no condition function specified';
          if (!condition.type) throw 'no condition type specified';

          //This is the function that checks whether the condition is applicable to the OQE
          let conditionFunction = conditionFunctions[condition.condition];
          if (!conditionFunction) throw 'no condition logic found';

          if (conditionFunction()) {
            let conditionType = condition.type.toUpperCase();

            if (conditionType === CONDITION_TYPE_REPLACE) {
              if (condition.values) {
                optionsList = condition.values || [];
              } else {
                throw 'no values found for replace';
              }
            } else if (conditionType === CONDITION_TYPE_APPEND) {
              if (condition.values) {
                let origValues = fieldObj.dropdownList.trim();
                let appendValues = condition.values.join(LIST_ITEM_DELIMITER).trim();
                let addComma = origValues.length > 0 && appendValues.length > 0;

                optionsList = (origValues + (addComma ? ',' : '') + appendValues).split(',');
              } else {
                throw 'no values found for append';
              }
            } else if (conditionType === CONDITION_TYPE_FILTER) {
              if (!condition.filter) throw 'no filter function specified';

              //This is the function that does the filtering of the default values list
              let filterFunction = filterFunctions[condition.filter];
              if (!filterFunction) throw 'no filter logic found';

              //Turns CSV string of dropdown list values into an array, passes it to the filter
              //function, and converts returned array of filtered values back into a CSV string
              let inputValuesArray = optionsList;
              let filteredValuesArray = filterFunction(inputValuesArray);
              let filteredValues = filteredValuesArray.join(LIST_ITEM_DELIMITER);

              //Note: We use different logic here to check if filteredValues
              //exists because we don't want it to fail for an empty string
              if (typeof filteredValues === 'string') {
                optionsList = filteredValues.split(',');
              } else {
                throw 'invalid result from filter';
              }
            } else {
              throw 'unrecognized condition type';
            }
          }
        } catch (ex) {
          console.error(' list value conditional update failed: ' + ex);
        }
      });
    }
  }, []);

  React.useEffect(() => {
    if (lastOQETriggered && lastOQETriggered.current && defaultValues.has(id)) {
      lastOQETriggered.current.children.map((childOfLastOQEEvent: string) => {
        if (childOfLastOQEEvent === id) {
          // console.log(
          //   `Setting default values on ${id} ` + JSON.stringify(defaultValues)
          // );
          onChange(fieldObj.oqe, defaultValues.get(id));

          handleCommentRequired(defaultValues.get(id) || '');

          const map = new Map(defaultValues);
          map.delete(id);
          setDefaultValues(new Map(map));
        }
      });
    } else if (defaultValues.has(id)) {
      // console.log(
      //   `Setting default values on ${id} ` + JSON.stringify(defaultValues)
      // );

      onChange(fieldObj.oqe, defaultValues.get(id));

      handleCommentRequired(defaultValues.get(id) || '');

      const map = new Map(defaultValues);
      map.delete(id);
      setDefaultValues(new Map(map));
    }
  }, [defaultValues.size]);

  function handleInputChange(value: string) {
    let upperCaseValue = '';

    if (value) {
      upperCaseValue = value.toUpperCase();
    }

    console.log(` Selected Option is: ${upperCaseValue}`);

    setInputValue(upperCaseValue);

    if (parentOQEsWithJSON) {
      if (parentOQEsWithJSON.current.size > 0) {
        const keys = parentOQEsWithJSON.current.keys();
        let i;
        for (i of keys) {
          if (i === id) {
            //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map
            setParentOQEsValues(new Map(parentOQEsValues.set(id, upperCaseValue)));
            setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, upperCaseValue)));
          }
        }
      }
    }

    handleCommentRequired(value);
  }

  const getChildOQE = () => {
    // console.log("RUnning Use EFFECT " + id );

    let childOQEs: string[] = [];

    const attGroups = additionalReqsObj && additionalReqsObj.attributeGroups;
    attGroups &&
      attGroups.map((ag: JSONObject) => {
        if (ag.childOQES as JSONArray) {
          const copy = [...(ag.childOQES as JSONArray)];
          copy?.map((childOQE) => {
            childOQEs.push(childOQE as string);
          });
        }
      });
    return childOQEs;
  };

  const setTextfieldValue = (selectedValueFromList: string) => {
    setErrors(prev=>({...prev, [fieldObj.oqe]:''}));
    if (lastOQETriggered) {
      const childOQEs = getChildOQE();

      lastOQETriggered.current = {
        id: id,
        displayType: 'DROPDOWN',
        selection: selectedValueFromList,
        children: childOQEs,
      };
    }

    //Set the actual value for this OQE
    onChange(fieldObj.oqe, selectedValueFromList);

    if (parentOQEsWithJSON) {
      if (parentOQEsWithJSON.current.size > 0) {
        const keys = parentOQEsWithJSON.current.keys();
        let i;
        for (i of keys) {
          if (i === id) {
            //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map
            setParentOQEsValues(new Map(parentOQEsValues.set(id, selectedValueFromList)));
            setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, selectedValueFromList)));
          }
        }
      }
    }

    handleCommentRequired(selectedValueFromList);

    //Set value in order for kick sign page to know to show/hide the Comments field for regular CPJ kicks.
    setCheckForKickReasonOther && setCheckForKickReasonOther(`{"oqe": "${id}","reason": "${selectedValueFromList}"}`);
  };

  return (
    <Autocomplete
      disabled={isDisabled}
      autoComplete
      autoHighlight
      clearOnEscape
      fullWidth
      freeSolo={!!freeSolo}
      options={optionsList.map((item) => item.trim()) || []}
      value={fieldObj.value || ''}
      onInputChange={(event, newInputValue) => {
        handleInputChange(newInputValue);
      }}
      onBlur={(e) => {
        if (freeSolo) {
          setTextfieldValue(inputValue);
        }
      }}
      onChange={(event, newValue) => {
        setTextfieldValue(newValue);
      }}
      renderInput={(params) => (
        <TextField
          autoComplete='off'
          helperText={error?error:isOQEConditional?'Conditionally required':' '}
          error={!!error}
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

function checkForFitLocation(leadTrade: string) {
  let check = false;
  if (leadTrade) {
    const firstChar = leadTrade.charAt(0);
    for (let i = 1; i < 10; i++) {
      if (i.toString() === firstChar) {
        check = true;
        break;
      }
    }
  }
  return check;
}
