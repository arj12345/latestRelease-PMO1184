import React, { ChangeEvent } from 'react';
import { RoutingTypeOqe } from '../../../../model';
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
import { generateCollectionLabel, isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';
import { OQE_COLLECTIONS, PROCESS_TYPES } from '../../../../constants/Strings';
import { DEFAULT_FILLERS_COLLECTION_LABELS, DEFAULT_FILLERS_COLLECTION_STATE } from '../../../../constants/Defaults';
import { DEFAULT_OQE_LENGTH } from '../../../../constants/Numbers';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import { getCollectionMembers, getCollectionType } from '../helpers';
import {CpjAssignment, CpjAssignmentResponse, MapCollection} from "../../../../model/ers/Ers";
import {getFillersName} from "../../../../utils/signatures";
import {ErrorType} from "../SignRoutingStepDrawer";

interface CollectionOQEProps {
  cpjAssignmentsData: CpjAssignmentResponse | null,
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
  processType: string;
  errors: ErrorType;
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>;
  previousFillers: MapCollection;
}

function getCollectionArrayDefaultState(fieldObj: RoutingTypeOqe, processType: string, counter?: number) {
  if (fieldObj.oqe === OQE_COLLECTIONS.FILLERS_COLLECTION) return DEFAULT_FILLERS_COLLECTION_STATE(processType, counter);

  return DEFAULT_FILLERS_COLLECTION_STATE(processType);
}

export default function CollectionOQE(props: CollectionOQEProps) {
  const {cpjAssignmentsData, fieldObj, oqes, onChange, processType, previousFillers, errors, setErrors} = props;
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe), [oqes]);
  const defaultState = getCollectionArrayDefaultState(fieldObj, processType);
  const [collectionMap, setCollectionMap] = React.useState<MapCollection>(fieldObj.value || { 0: defaultState });
  const maxLength = fieldObj.maxLength || DEFAULT_OQE_LENGTH;
  const heatNumbers: string[] = [];
  cpjAssignmentsData?.assignments?.forEach((assignment: CpjAssignment) => {
    const {heatNumber1, heatNumber2, heatNumber3, heatNumber4} = assignment;
    heatNumbers.push(...[heatNumber1, heatNumber2, heatNumber3, heatNumber4]);
  });
  const fillerMicOptions = Array.from(new Set(heatNumbers));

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

    console.log(keys.length+1)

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
          const error = errors[name]
          const deleteDisabled = (parseInt(key)+1) !== Object.keys(collectionMap).length || (parseInt(key) === 0);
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
                <IconButton disabled={deleteDisabled} onClick={() => handleRemoveOQEItem(key)}>
                  <CancelOutlinedIcon color={deleteDisabled ? 'disabled' : 'error'} />
                </IconButton>
              </div>
              {fillerMicOptions.length > 0?
                  <Autocomplete
                      disabled={isDisabled}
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
                              multiline
                              helperText={error || ' '}
                              error={!!error}
                              maxRows={maxLength > 25 ? 2 : 1}
                              variant={"filled"}
                              inputProps={{
                                ...params.inputProps,
                                maxLength: maxLength,
                                style: { textTransform: 'uppercase' }
                              }}
                              label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerMic}
                          />
                      )}
                  />:
                  <TextField
                      autoComplete='off'
                      variant='filled'
                      value={oqe.FillerMic || ''}
                      disabled={isDisabled}
                      inputProps={{ maxLength: maxLength, style: { textTransform: 'uppercase' } }}
                      maxRows={maxLength > 25 ? 2 : 1}
                      error={!!error}
                      helperText={error || ' '}
                      multiline
                      fullWidth
                      onChange={(e) => handleInputChange(key, 'FillerMic', e.target.value, name)}
                      required={fieldObj.oqeRequired === 'Y'}
                      label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerMic}
                  />
              }

              <TextField
                autoComplete='off'
                helperText=' '
                variant='filled'
                fullWidth
                value={oqe.FillerMatType || ''}
                disabled={isDisabled}
                inputProps={{ maxLength: maxLength, style: { textTransform: 'uppercase' } }}
                maxRows={maxLength > 25 ? 2 : 1}
                multiline
                onChange={(e) => handleInputChange(key, 'FillerMatType', e.target.value)}
                required={fieldObj.oqeRequired === 'Y'}
                label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerMatType}
              />
              <TextField
                autoComplete='off'
                helperText=' '
                variant='filled'
                fullWidth
                value={oqe.FillerMatSize || ''}
                disabled={isDisabled}
                inputProps={{ maxLength: maxLength, style: { textTransform: 'uppercase' } }}
                maxRows={maxLength > 25 ? 2 : 1}
                multiline
                onChange={(e) => handleInputChange(key, 'FillerMatSize', e.target.value)}
                required={fieldObj.oqeRequired === 'Y'}
                label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerMatSize}
              />
              {PROCESS_TYPES.P1 !== processType ? undefined : (
                <TextField
                  autoComplete='off'
                  helperText=' '
                  fullWidth
                  variant='filled'
                  value={oqe.FillerRmrNum || ''}
                  disabled={isDisabled}
                  inputProps={{ maxLength: maxLength, style: { textTransform: 'uppercase' } }}
                  maxRows={maxLength > 25 ? 2 : 1}
                  multiline
                  onChange={(e) => handleInputChange(key, 'FillerRmrNum', e.target.value)}
                  required={fieldObj.oqeRequired === 'Y'}
                  label={DEFAULT_FILLERS_COLLECTION_LABELS.FillerRmrNum}
                />
              )}
              {PROCESS_TYPES.P1 !== processType ? undefined : (
                <FormControl disabled={isDisabled}>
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

        <Button fullWidth variant='outlined' style={{margin:'1.5rem 0rem'}} onClick={handleAddOQEItem}>
          <AddOutlinedIcon style={{ marginRight: '.5rem' }} /> Additional {label.substring(0, label.length - 1)}
        </Button>
      
      </>
    );
  }

  return null;


}
