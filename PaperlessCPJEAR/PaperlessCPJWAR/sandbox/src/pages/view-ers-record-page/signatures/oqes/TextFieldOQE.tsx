import React, { ChangeEvent } from 'react';
import { RoutingTypeOqe } from '../../../../model';
import dayjs, { Dayjs } from 'dayjs';
import { TextField, Theme, useMediaQuery } from '@mui/material';
import { DesktopDatePicker, LocalizationProvider, MobileDatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';

interface TextFieldOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
}

export default function TextFieldOQE({ fieldObj, oqes, onChange }: TextFieldOQEProps) {
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'));
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe), [oqes]);

  function handleInputChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    onChange(fieldObj.oqe, e.target.value);
  }

  function handleDateChange(newValue: Dayjs | null) {
    onChange(fieldObj.oqe, newValue);
  }

  return (
    <>
      {fieldObj.displayType2 === 'DATE' ? (
        isMobile ? (
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <MobileDatePicker
              key={fieldObj.oqe}
              disabled={isDisabled}
              label={fieldObj.oqeDisplayname}
              inputFormat='MM/DD/YYYY'
              value={fieldObj.value || dayjs()}
              onChange={handleDateChange}
              renderInput={(params) => <TextField {...params} variant='filled' required={isRequired} />}
            />
          </LocalizationProvider>
        ) : (
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDatePicker
              key={fieldObj.oqe}
              disabled={isDisabled}
              label={fieldObj.oqeDisplayname}
              inputFormat='MM/DD/YYYY'
              value={fieldObj.value || dayjs()}
              onChange={handleDateChange}
              renderInput={(params) => <TextField {...params} variant='filled' required={isRequired} />}
            />
          </LocalizationProvider>
        )
      ) : (
        <TextField
          variant='filled'
          value={fieldObj.value || ''}
          key={fieldObj.oqe}
          //TODO make sure to grab disabled from additionalRequirements json string
          disabled={isDisabled}
          inputProps={{ maxLength: fieldObj.maxLength, style: { textTransform: 'uppercase' } }}
          maxRows={fieldObj.maxLength > 25 ? 2 : 1}
          multiline
          onChange={handleInputChange}
          required={fieldObj.oqeRequired === 'Y'}
          label={fieldObj.oqeDisplayname}
        />
      )}
    </>
  );
}
