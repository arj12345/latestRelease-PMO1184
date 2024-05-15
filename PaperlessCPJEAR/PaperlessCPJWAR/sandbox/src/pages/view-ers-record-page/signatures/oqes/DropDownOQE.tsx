import React from 'react';
import {LeadInstallRequirements, RoutingTypeOqe} from '../../../../model';
import { Autocomplete, TextField, Typography } from '@mui/material';
import { SpecialConditionsP1Type, isCommentRequiredBasedOnOtherKick, isCommentRequiredBasedOnOtherKickOqe, isOqeDisabledBasedOnOtherOqes, isOqeRequired, updateDropdownOptionsBasedOnConditions } from '../utils';
import { JSONArray, JSONObject, getParentOQE } from './additionalRequirements';
import { Condition, ErrorType, LastOQETriggeredType } from '../SignRoutingStepDrawer';
import { COMMENT_REQ_TYPE_ENTRY, COMMENT_REQ_TYPE_SELECT, CONDITION_TYPE_APPEND, CONDITION_TYPE_FILTER, CONDITION_TYPE_REPLACE, LIST_ITEM_DELIMITER } from '../../../../constants/Strings';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import Collapse from '@mui/material/Collapse';
import usePrevious from '../../../../custom-hooks/usePrevious';
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

interface DropDownOQEProps {
  isPartialSignature?: boolean
  isSuperUser?: boolean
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
  errors: ErrorType;
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>;
  setOqesRequiringComment: React.Dispatch<React.SetStateAction<string[]>>;
  oqesRequiringComment: string[];
  previousOQEValue:string|undefined;
  leadInstallReqObj?: LeadInstallRequirements
}

export default function DropDownOQE({
  isPartialSignature = false,
  isSuperUser= false,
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
  setOqesRequiringComment,
  oqesRequiringComment,
  previousOQEValue,
  leadInstallReqObj
}: DropDownOQEProps) {
  const isRequired = disableComponent ? false : isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe) || disableComponent, [oqes, disableComponent]);
  const prevPreviousOQEValue = usePrevious(previousOQEValue);
  const helperText = fieldObj?.additionalRequirements ? JSON.parse(fieldObj?.additionalRequirements)?.helperText : null


  const additionalReqsObj = fieldObj.additionalRequirements ? JSON.parse(fieldObj.additionalRequirements) : null;
  //TODO make sure to move fit location logic into conditions additional requironments;
  let optionsList = getOptionsList()

  if(additionalReqsObj){
    const noShouldBeFiltered = !isPartialSignature &&
                               additionalReqsObj.allowNo === false &&
                               (!additionalReqsObj.superUserOverride ||
                               (additionalReqsObj.superUserOverride && !isSuperUser));
    if (noShouldBeFiltered) {
      optionsList = optionsList.filter((option: string) => option !== "NO");
    }
    const newList = updateDropdownOptionsBasedOnConditions(additionalReqsObj, specialConditions, parentOQEsValues, fieldObj, optionsList)
    optionsList = newList?.length === 0 ? fieldObj.dropdownList.split(',') : newList;
  }


  const isCommentRequiredBasedOnKick = isCommentRequiredBasedOnOtherKickOqe(fieldObj)
  let helperMessage = (oqesRequiringComment.includes(fieldObj.oqe) || isCommentRequiredBasedOnKick) ? 'Please note that a comment is required based on your entry above.' : null;

  const error = errors[fieldObj.oqe]?.length<=24 ? errors[fieldObj.oqe] : null;
  const longError = errors[fieldObj.oqe]?.length>24 ? errors[fieldObj.oqe] : null;
  //TODO do we woant to enable error on required oqes ask Sean
  const [inputValue, setInputValue] = React.useState('');

  const isOQEConditional = getParentOQE(fieldObj.additionalRequirements) && isOqeRequired(fieldObj);

  React.useEffect(() => {
    if (isDisabled && isOQEConditional && !!fieldObj.value) {
      onChange(fieldObj.oqe, defaultValues.get(id) || '');
    }
  }, [isDisabled, isOQEConditional]);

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

    if (commentRequired) {
      //Comment required. Add oqe to the oqesRequiringComment array if it's not already there
      if (oqesRequiringComment.indexOf(id) == -1) {
        setOqesRequiringComment([...oqesRequiringComment, id]);
      }
    } else {
      //Comment not required. Remove oqe from the oqesRequiringComment array if it's already there
      let indexToRemove = oqesRequiringComment.indexOf(id);

      if (indexToRemove != -1) {
        setOqesRequiringComment(
          oqesRequiringComment.filter((value, index) => {
            return index != indexToRemove;
          })
        );
      }
    }
  };

  React.useEffect(()=>{
    if(!previousOQEValue) return;
    
    if(fieldObj?.value === undefined){

      setTextfieldValue(previousOQEValue);
    }

  },[previousOQEValue, fieldObj])

  React.useEffect(() => {
    const oqeDefaultValue =  defaultValues.get(id);
    if (lastOQETriggered && lastOQETriggered.current && defaultValues.has(id)) {
      lastOQETriggered.current.children.map((childOfLastOQEEvent: string) => {
        if (childOfLastOQEEvent === id) {
          // console.log(
          //   `Setting default values on ${id} ` + JSON.stringify(defaultValues)
          // );
          onChange(fieldObj.oqe, oqeDefaultValue);
          handleCommentRequired(oqeDefaultValue || '');

          const map = new Map(defaultValues);
          map.delete(id);
          setDefaultValues(new Map(map));
        }
      });
    } else if (defaultValues.has(id) && prevPreviousOQEValue === previousOQEValue) {
      // console.log(
      //   `Setting default values on ${id} ` + JSON.stringify(defaultValues)
      // );

      onChange(fieldObj.oqe, oqeDefaultValue);

      handleCommentRequired(oqeDefaultValue || '');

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
          // if it is part of a collection we need to strip off the counter before comparing, and use i to set the value instead of id
          if(additionalReqsObj?.collectionParent){
            const idWithoutCounter = id.substring(0, id.lastIndexOf("_"));
            if (i === idWithoutCounter) {
              //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map
              setParentOQEsValues(new Map(parentOQEsValues.set(i, value)));
              setParentOQEsDefaults(new Map(parentOQEsDefaults.set(i, value)));
            }
          }
          else{
            if (i === id) {
              //if the current oqe we are selecting is a parent OQE, update its value in the parentOQEsValues map
              setParentOQEsValues(new Map(parentOQEsValues.set(id, value)));
              setParentOQEsDefaults(new Map(parentOQEsDefaults.set(id, value)));
            }
          }
        }
      }
    }

    handleCommentRequired(value);
  }

  function getOptionsList () {
    let optionsList = fieldObj.dropdownList

    if(id === 'LOCATION' && checkForFitLocation(leadTrade)){

      optionsList = fieldObj.dropdownList.replace(',NNS', '')

    }

    if(id === 'NDT_USED'){

      if(leadInstallReqObj?.leadInstallReq?.exclusionInspPanelSide){
        optionsList = fieldObj.dropdownList.replace('VT', '')
      }
      else{
        optionsList = fieldObj.dropdownList.replace(',IV', '')
      }

    }

    return optionsList.split(',').map((item) => item.trim()) || []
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
    setErrors((prev) => ({ ...prev, [fieldObj.oqe]: '' }));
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
    <div>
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
            helperText={error ? error : isOQEConditional ? 'Conditionally required' : helperText ? helperText : ' '}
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
      <Collapse in={!!helperMessage}>
        <div style={{display:'flex', marginTop:'.5rem', marginBottom:'1.5rem', alignItems:'center', textAlign:'left', gap:'.5rem'}}>
        <WarningAmberOutlinedIcon color='warning' />
        <Typography component={'div'}  variant='caption' color={'textSecondary'} ><i>{helperMessage||''}</i></Typography>
      </div>
      </Collapse>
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
    </div>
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
