import React from 'react';
import {LeadInstallRequirements, RoutingTypeOqe, WeldProc} from '../../../../model';
import { Autocomplete, TextField, Typography } from '@mui/material';
import { SpecialConditionsP1Type, isCommentRequiredBasedOnOtherKick, isCommentRequiredBasedOnOtherKickOqe, isOqeDisabledBasedOnOtherOqes, isOqeRequired, updateDropdownOptionsBasedOnConditions } from '../utils';
import { JSONArray, JSONObject, getParentOQE } from './additionalRequirements';
import { Condition, ErrorType, LastOQETriggeredType } from '../SignRoutingStepDrawer';
import {
  COMMENT_REQ_TYPE_ENTRY,
  COMMENT_REQ_TYPE_SELECT,
  CONDITION_TYPE_APPEND,
  CONDITION_TYPE_FILTER,
  CONDITION_TYPE_REPLACE,
  LIST_ITEM_DELIMITER, P2_ROOT_LAYER_5XVT,
  PROCESS_TYPES
} from '../../../../constants/Strings';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import Collapse from '@mui/material/Collapse';
import usePrevious from '../../../../custom-hooks/usePrevious';
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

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
  processType: string
  leadInstallReqObj?: LeadInstallRequirements,
  isValidating: boolean,
  currentRouting: string
  weldProcs?:  WeldProc[] | null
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
  processType,
  leadInstallReqObj,
  isValidating,
    currentRouting,
    weldProcs
}: DropDownOQEProps) {
  const isRequired = disableComponent ? false : isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe) || disableComponent, [oqes, disableComponent]);
  const prevPreviousOQEValue = usePrevious(previousOQEValue);
  const helperText = fieldObj?.additionalRequirements ? JSON.parse(fieldObj?.additionalRequirements)?.helperText : null
  //PMO 1184 drop 3 - Removed for P2 since root layer 5xvt always kicks to weld root layer. May also need to change for p1 once we get to that process map. @TODO1184
  const kickInfoMessage = processType === PROCESS_TYPES.P1 && (fieldObj?.value === "20 - Not Welded" || fieldObj?.value === "21 - Weld Incomplete") && currentRouting === P2_ROOT_LAYER_5XVT ? "Under Welded Kick Reason selected. Next Routing will be WELD ROOT LAYER" : null;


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

      if (defaultValues.has(id) && prevPreviousOQEValue === previousOQEValue) {

      //TODO oqe default was overwriting corrective sign previous value. This change fixes that but may need to looked at again in future
      if(previousOQEValue && (previousOQEValue !== oqeDefaultValue)){
        setTextfieldValue(previousOQEValue)
        return
      }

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

    // console.log(` Selected Option is: ${upperCaseValue}`);

    setInputValue(upperCaseValue);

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

    handleCommentRequired(value);
  }

  function getOptionsList () {
    let optionsList = fieldObj.dropdownList

    if(id === 'LOCATION' && checkForFitLocation(leadTrade)){

      optionsList = fieldObj.dropdownList.replace(',NNS', '')

    }

    if(id === 'NDT_USED' && processType === PROCESS_TYPES.LEADF4){

      if(leadInstallReqObj?.leadInstallReq?.exclusionInspPanelSide){
        optionsList = fieldObj.dropdownList.replace('VT', '')
      }
      else{
        optionsList = fieldObj.dropdownList.replace(',IV', '')
      }

    }

    //PMO-1184 Drop 3 We need the tech sheet used oqe to populate based on what tech sheets have been selected.
    // We will loop through the weld procedures and grab any that were selected "S" or "M"
    if(id === 'TECH_SHEET_USED'){
      const listOfSelectedTechSheets = []

      if(weldProcs){
        for(let proc of weldProcs){
          if(proc.wp_selected === "S" || proc.wp_selected === "M"){
            const techSheet = proc.wp_tech_sht?.trim()
            const rev = proc.wp_revision?.trim()

            const combinedString = `${techSheet} - Rev ${rev}`
            listOfSelectedTechSheets.push(combinedString)
          }
        }
      }
      optionsList = listOfSelectedTechSheets.join(",")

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
        disabled={isDisabled || isValidating}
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
            error={!!error || !!longError}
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
      <Collapse in={!!helperMessage || !!kickInfoMessage}>
        <div style={{display:'flex', marginTop:'.5rem', marginBottom:'1.5rem', alignItems:'center', textAlign:'left', gap:'.5rem'}}>
          {!!helperMessage ?
              <WarningAmberOutlinedIcon color='warning' />
              :
              <InfoOutlinedIcon color='info'/>
          }
        <Typography component={'div'}  variant='caption' color={'textSecondary'} ><i>{helperMessage||kickInfoMessage||''}</i></Typography>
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
