import React, { ChangeEvent } from 'react';
import {ErsInfo, RoutingTypeOqe, SignatureWithOQESAndFiller} from '../../../../model';
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
  Paper,
  Typography,
  IconButton,
  Button,
  Divider, Autocomplete,
} from '@mui/material';
import {generateCollectionLabel, isGoodSign, isOqeDisabledBasedOnOtherOqes, isOqeRequired} from '../utils';
import {OQE_COLLECTIONS, P2_FIT, P2_TACK, P2_WELD_ROOT_LAYER, PROCESS_TYPES} from '../../../../constants/Strings';
import {
  DEFAULT_FILLERS_COLLECTION_LABELS,
  DEFAULT_FILLERS_COLLECTION_STATE,
  FIT_POPULATED_FILLERS_COLLECTION_STATE
} from '../../../../constants/Defaults';
import { DEFAULT_OQE_LENGTH } from '../../../../constants/Numbers';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import { getCollectionMembers, getCollectionType } from '../helpers';
import {CpjAssignment, CpjAssignmentResponse, MapCollection} from "../../../../model/ers/Ers";
import {getFillersName} from "../../../../utils/signatures";
import {ErrorType} from "../SignRoutingStepDrawer";
import Collapse from "@mui/material/Collapse";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

interface CollectionOQEProps {
  cpjAssignmentsData: CpjAssignmentResponse | null,
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
  processType: string;
  errors: ErrorType;
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>;
  previousFillers: MapCollection;
  ersInfo: ErsInfo;
  isValidating: boolean;
  signatures: SignatureWithOQESAndFiller[];
}

function getCollectionArrayDefaultState(fieldObj: RoutingTypeOqe, processType: string, counter?: number) {
  if (fieldObj.oqe === OQE_COLLECTIONS.FILLERS_COLLECTION) return DEFAULT_FILLERS_COLLECTION_STATE(processType, counter);

  return DEFAULT_FILLERS_COLLECTION_STATE(processType);
}

//PMO-1184 Drop 3 On Tack route step we want to pull up oqes that were entered on fit for the consumable insert to populate the first set of filler oqes
function getCollectionArrayDefaultStatePopulated(fieldObj: RoutingTypeOqe, processType: string, signatures: SignatureWithOQESAndFiller[],  counter?: number) {
  if (fieldObj.oqe === OQE_COLLECTIONS.FILLERS_COLLECTION){
    //Get the existing non kicked Fit sign
    const lastGoodFitSign = signatures.filter((s) => isGoodSign(s.signature) && s.signature.routingType === P2_FIT);
    //Get the mic material type and size off of it
    const mic = lastGoodFitSign?.[0]?.oqesCollection?.find((oqe) => oqe.name.trim() === 'INSERT_MIC')?.value || "";
    const matType = lastGoodFitSign?.[0]?.oqesCollection?.find((oqe) => oqe.name.trim() === 'INSERT_MATERIAL_TYPE')?.value || "";
    const matSize = lastGoodFitSign?.[0]?.oqesCollection?.find((oqe) => oqe.name.trim() === 'INSERT_SIZE')?.value || "";

    //Set those as our defaults
    return FIT_POPULATED_FILLERS_COLLECTION_STATE(processType, mic, matType, matSize, counter);
  }

  return DEFAULT_FILLERS_COLLECTION_STATE(processType);
}

export default function CollectionOQE(props: CollectionOQEProps) {
  const {cpjAssignmentsData, fieldObj, oqes, onChange, processType, previousFillers, errors, setErrors, ersInfo, isValidating,signatures} = props;
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe), [oqes]);
  //PMO-1184 Drop 3 On Tack route step we want to pull up oqes that were entered on fit for the consumable insert to populate the first set of filler oqes
  const defaultState = (fieldObj.routingType === P2_TACK || fieldObj.routingType === P2_WELD_ROOT_LAYER) ? getCollectionArrayDefaultStatePopulated(fieldObj, processType,signatures) : getCollectionArrayDefaultState(fieldObj, processType);
  const [collectionMap, setCollectionMap] = React.useState<MapCollection>(fieldObj.value || { 0: defaultState });
  const maxLength = fieldObj.maxLength || DEFAULT_OQE_LENGTH;
  const heatNumbers: string[] = [];
  cpjAssignmentsData?.assignments?.forEach((assignment: CpjAssignment) => {
    const {heatNumber1, heatNumber2, heatNumber3, heatNumber4} = assignment;
    heatNumbers.push(...[heatNumber1, heatNumber2, heatNumber3, heatNumber4]);
  });
  const fillerMicOptions = Array.from(new Set(heatNumbers)).filter(Boolean); //filter out nulls undefines and empty strings

  React.useEffect(() => {
    onChange(fieldObj.oqe, collectionMap);
  }, [collectionMap]);

  React.useEffect(() => {
    if(previousFillers && Object.keys(previousFillers).length !== 0){
      setCollectionMap(previousFillers)
    }
  }, []);

  function handleAddOQEItem() {
    const keys = Object.keys(collectionMap);
    const key = keys.length === 0 ? 0 : parseInt(keys.at(-1) as string) + 1;

    // console.log(keys.length+1)

    setCollectionMap((prev) => ({
      ...prev,
      [key]: getCollectionArrayDefaultState(fieldObj, processType, keys.length+1 ),
    }));
  }

  function handleRemoveOQEItem(key: string) {
    setCollectionMap((prev) => {
      const prevCopy = { ...prev };
      delete prevCopy[key];
      return prevCopy;
    });
  }

  function handleInputChange(oqeKey: string, fieldKey: string, value: string, name?: string) {
    if(name){
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }

    setCollectionMap((prev) => ({
      ...prev,
      [oqeKey]: {
        ...prev[oqeKey],
        [fieldKey]: value,
      },
    }));
  }

  const label = generateCollectionLabel(fieldObj.oqe);





  //TODO make sure to utilize new wireframes from Sean

  //TODO Ask Sean about the lable for each collection

  if (fieldObj.oqe === OQE_COLLECTIONS.FILLERS_COLLECTION) {

    return (
      <>
      
        <Typography variant='subtitle1'>{label}</Typography>
        {Object.entries(collectionMap).map(([key, oqe]) => {
          const name = getFillersName(oqe.Counter.toString())
          const error = errors[name]?.length<=24 ? errors[name] : null;
          const longError = errors[name]?.length>24 ? errors[name] : null;

          const nameType = getFillersName(oqe.Counter.toString(), "Type")
          const errorType = errors[nameType]?.length<=24 ? errors[nameType] : null;
          const longErrorType = errors[nameType]?.length>24 ? errors[nameType] : null;

          const nameSize = getFillersName(oqe.Counter.toString(), "Size")
          const errorSize= errors[nameSize]?.length<=24 ? errors[nameSize] : null;
          const longErrorSize = errors[nameSize]?.length>24 ? errors[nameSize] : null;

          const deleteDisabled = (parseInt(key)+1) !== Object.keys(collectionMap).length || (parseInt(key) === 0);
          const isJointButtWeld = ersInfo?.jointType === "WB"

          const isRequired = key === '0' ? processType === PROCESS_TYPES.P1 || (processType === PROCESS_TYPES.P2 && !isJointButtWeld) : false
          return (
            <Paper
              variant='outlined'
              elevation={0}
              style={{ padding: '1rem', gap: '.5rem', display: 'flex', flexDirection: 'column', width: '100%', marginTop:'1.5rem' }}
              key={key}
            >
              <div style={{ display: 'flex', alignContent: 'center', alignItems: 'center', verticalAlign: 'center', textAlign: 'center' }}>
                <Typography style={{ flex: 1, textAlign: 'left' }} variant='subtitle2'>
                  {label.substring(0, label.length - 1)} {parseInt(key) + 1}
                </Typography>
                <IconButton disabled={deleteDisabled || isDisabled || isValidating} onClick={() => handleRemoveOQEItem(key)}>
                  <CancelOutlinedIcon color={(deleteDisabled || isDisabled || isValidating) ? 'disabled' : 'error'} />
                </IconButton>
              </div>
              {fillerMicOptions.length > 0?
                  <Autocomplete
                      disabled={isDisabled || isValidating}
                      clearOnEscape
                      autoComplete
                      autoHighlight
                      fullWidth
                      options={fillerMicOptions}
                      value={oqe.FillerMic || ''}
                      onChange={(e, newValue) =>
                          handleInputChange(key, 'FillerMic', newValue ?? "", name)
                      }
                      onInputChange={(e, newValue) =>
                          handleInputChange(key, 'FillerMic', newValue, name)
                      }
                      renderInput={(params) => (
                          <TextField
                              {...params}
                              autoComplete={"off"}
                              required={fieldObj.oqeRequired === 'Y'}
                              //multiline
                              helperText={error || ' '}
                              error={!!error}
                              //maxRows={maxLength > 25 ? 2 : 1}
                              variant={"filled"}
                              inputProps={{
                                ...params.inputProps,
                                maxLength: maxLength,
                              }}
                              label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerMic}
                          />
                      )}
                  />:
                  <TextField
                      autoComplete='off'
                      variant='filled'
                      value={oqe.FillerMic || ''}
                      disabled={isDisabled || isValidating}
                      inputProps={{ maxLength: maxLength }}
                      //maxRows={maxLength > 25 ? 2 : 1}
                      error={!!error || !!longError}
                      helperText={error || ' '}
                      //multiline
                      fullWidth
                      onChange={(e) => handleInputChange(key, 'FillerMic', e.target.value, name)}
                      required={isRequired}
                      label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerMic}
                  />
              }
              <Collapse in={!!longError}>
                <div style={{display:'flex', marginTop:'.5rem', marginBottom:'1.5rem', alignItems:'center', textAlign:'left', gap:'.5rem'}}>
                  <ErrorOutlineIcon color='error' />
                  <Typography component={'div'}  variant='caption' color={'textSecondary'} ><i>{longError||''}</i></Typography>
                </div>
              </Collapse>
              <TextField
                autoComplete='off'
                variant='filled'
                fullWidth
                value={oqe.FillerMatType || ''}
                disabled={isDisabled || isValidating}
                inputProps={{ maxLength: maxLength }}
                //maxRows={maxLength > 25 ? 2 : 1}
                error={!!errorType || !!longErrorType}
                helperText={errorType || ' '}
                //multiline
                onChange={(e) => handleInputChange(key, 'FillerMatType', e.target.value, nameType)}
                required={isRequired}
                label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerMatType}
              />
              <Collapse in={!!longErrorType}>
                <div style={{display:'flex', marginTop:'.5rem', marginBottom:'1.5rem', alignItems:'center', textAlign:'left', gap:'.5rem'}}>
                  <ErrorOutlineIcon color='error' />
                  <Typography component={'div'}  variant='caption' color={'textSecondary'} ><i>{longErrorType||''}</i></Typography>
                </div>
              </Collapse>
              <TextField
                autoComplete='off'
                variant='filled'
                fullWidth
                value={oqe.FillerMatSize || ''}
                disabled={isDisabled || isValidating}
                inputProps={{ maxLength: maxLength }}
                //maxRows={maxLength > 25 ? 2 : 1}
                error={!!errorSize || !!longErrorSize}
                helperText={errorSize || ' '}
                //multiline
                onChange={(e) => handleInputChange(key, 'FillerMatSize', e.target.value, nameSize)}
                required={isRequired}
                label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerMatSize}
              />
              <Collapse in={!!longErrorSize}>
                <div style={{display:'flex', marginTop:'.5rem', marginBottom:'1.5rem', alignItems:'center', textAlign:'left', gap:'.5rem'}}>
                  <ErrorOutlineIcon color='error' />
                  <Typography component={'div'}  variant='caption' color={'textSecondary'} ><i>{longErrorSize||''}</i></Typography>
                </div>
              </Collapse>
              {PROCESS_TYPES.P1 !== processType ? undefined : (
                <TextField
                  autoComplete='off'
                  helperText='If Part on Hold or Rejected'
                  fullWidth
                  variant='filled'
                  value={oqe.FillerRmrNum || ''}
                  disabled={isDisabled || isValidating}
                  inputProps={{ maxLength: maxLength }}
                  //maxRows={maxLength > 25 ? 2 : 1}
                  //multiline
                  onChange={(e) => handleInputChange(key, 'FillerRmrNum', e.target.value)}
                  required={fieldObj.oqeRequired === 'Y'}
                  label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerRmrNum}
                />
              )}
              {PROCESS_TYPES.P1 !== processType ? undefined : (
                <FormControl disabled={isDisabled || isValidating}>
                  <FormLabel>{`${DEFAULT_FILLERS_COLLECTION_LABELS.FillerNotRecordedMQS}${isRequired ? ' *' : ''}`}</FormLabel>
                  <RadioGroup
                    value={oqe.FillerNotRecordedMQS || 'NO'}
                    defaultValue='NO'
                    onChange={(e) => handleInputChange(key, 'FillerNotRecordedMQS', e.target.value)}
                  >
                    <FormControlLabel value='NO' control={<Radio />} label='NO' />
                    <FormControlLabel value='YES' control={<Radio />} label='YES' />
                  </RadioGroup>
                </FormControl>
              )}
            </Paper>
          );
        })}

        <Button disabled={isDisabled || isValidating} fullWidth variant='outlined' style={{margin:'1.5rem 0rem'}} onClick={handleAddOQEItem}>
          <AddOutlinedIcon style={{ marginRight: '.5rem' }} /> Additional {label.substring(0, label.length - 1)}
        </Button>
      
      </>
    );
  }

  return null;


}
