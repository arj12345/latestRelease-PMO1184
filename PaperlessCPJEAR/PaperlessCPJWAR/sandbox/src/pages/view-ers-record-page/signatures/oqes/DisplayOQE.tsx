import React from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { TextField } from '@mui/material';

interface DisplayOQEProps {
  fieldObj: RoutingTypeOqe;
}

export default function DisplayOQE({ fieldObj }: DisplayOQEProps) {

  return (
    <TextField
      autoComplete='off'
      helperText=' '
      variant='filled'
      value={'//TODO Make sure to add the logic for default values'}
      key={fieldObj.oqe}
      //TODO make sure to grab disabled from additionalRequirements json string
      disabled={true}
      inputProps={{ maxLength: fieldObj.maxLength, style: { textTransform: 'uppercase' } }}
      maxRows={fieldObj.maxLength > 25 ? 2 : 1}
      multiline
      label={fieldObj.oqeDisplayname}
    />
  );
}
