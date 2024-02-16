import React from 'react';
import { RoutingTypeOqe } from '../../../../model';
import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material';
import { isOqeDisabledBasedOnOtherOqes, isOqeRequired } from '../utils';

interface AttachmentOQEProps {
  fieldObj: RoutingTypeOqe;
  oqes: RoutingTypeOqe[];
  onChange: (key: string, value: any) => void;
}

export default function AttachmentOQE({ fieldObj, oqes, onChange }: AttachmentOQEProps) {
  const isRequired = isOqeRequired(fieldObj);
  const isDisabled = React.useMemo(() => isOqeDisabledBasedOnOtherOqes(oqes, fieldObj.oqe), [oqes]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(fieldObj.oqe, e.target.value);
  };

  //TODO ask Sean about tooltip on radio buttons

  return <div>TODO</div>;
}
