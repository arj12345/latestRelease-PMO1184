import {
  Drawer,
  styled,
  IconButton,
  useMediaQuery,
  Theme,
  Typography,
  ToggleButtonGroup,
  ToggleButton,
  TextField,
  Skeleton,
  Button,
} from '@mui/material';
import React from 'react';
import CloseIcon from '@mui/icons-material/Close';
import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined';
import PushPinIcon from '@mui/icons-material/PushPin';
import { useDispatch, useSelector } from 'react-redux';
import { GetOqeState, RoutingTypeOqe } from '../../../model';
import { selectErsDetails, selectGetMyInfoOqeRequest, selectPreferences, selectProcessData, selectRoutingOqe } from '../../../redux/selectors';
import { DispatchType, RootState } from '../../../redux/store';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { NON_STRUCTURAL_OQE_TYPES, PROCESS_TYPES } from '../../../constants/Strings';
import getProcessType from '../../../utils/ers';
import { getMyInfoOqe, getOqe, postErsSignatureSignOff, postExecuteSign, updatePreferences } from '../../../redux/actions';
import { AppContext } from '../../../utils/LayoutWrapper';
import { OqeField, PostCpjSignOffParameters } from '../../../model/ers/ErsSignoff';
import TextFieldOQE from './oqes/TextFieldOQE';
import NumberOQE from './oqes/NumberOQE';
import BooleanOQE from './oqes/BooleanOQE';
import DropDownOQE from './oqes/DropDownOQE';
import StringOQE from './oqes/structural/StringOQE';
import BooleanSingleEntryOQE from './oqes/BooleanSingleEntryOQE';
import CollectionOQE from './oqes/CollectionOQE';
import DisplayOQE from './oqes/DisplayOQE';
import AttachmentOQE from './oqes/AttachmentOQE';
import DropDownStructuralOQE from './oqes/structural/DropDownStructuralOQE';
import RadioButtonOQE from './oqes/structural/RadioButtonOQE';

interface DrawerStyles {
  $width: string;
}

const CenteredRowDiv = styled('div')(({ theme }) => ({
  justifyItems: 'center',
  alignItems: 'center',
  textAlign: 'center',
  display: 'flex',
  gap: '.5rem',
  padding: '1rem 1rem 0rem 1rem',
}));

const ToggleButtonGroupWrapped = styled(ToggleButtonGroup)(({ theme }) => ({
  // marginTop:'1rem'
  // '&.MuiToggleButtonGroup-root':{
  //     borderRadius:'25px'
  // }
}));

const DrawerContainer = styled('div', {
  shouldForwardProp: (propName: string) => !propName.startsWith('$'),
})<DrawerStyles>(({ $width }) => ({
  width: $width ? $width : '20rem',
  height: '100%',
  overflowY: 'auto',
  padding: '1rem 1rem',
}));

type SignType = 'Sign' | 'Partial' | 'Kick';

type StructuralFieldTypes = 'STRING' | 'DATE' | 'NUMBER' | 'LIST';

interface SignRoutingStepDrawerProps {}

export default function SignRoutingStepDrawer({}: SignRoutingStepDrawerProps) {
  const [open, setOpen] = React.useState(true);
  const [signatureType, setSignatureType] = React.useState<SignType>('Sign');
  const [signatureStructuralForm, setSignatureStructuralForm] = React.useState<PostCpjSignOffParameters>({
    signoffOption: 'Sign',
    oqeFieldList: {
      oqeField: [],
    },
    comment: '',
  });
  const [signatureNonStructuralForm, setSignatureNonStructuralForm] = React.useState<RoutingTypeOqe[]>([]);
  const cancelTokenSource = axios.CancelToken.source();
  const dispatch: DispatchType = useDispatch();

  let { xref } = useParams();
  xref = xref?.toUpperCase();
  const ersDetails = useSelector((state: RootState) => selectErsDetails(state, xref || ''))?.data;
  const userPreferencesData = useSelector((state: RootState) => selectPreferences(state))?.data;
  const processType = (ersDetails && getProcessType(ersDetails)) || PROCESS_TYPES.OTHER;
  const overallData = useSelector((state: RootState) => selectProcessData(state, xref || '', ersDetails?.sequence || '', processType))?.data;

  const oqeStructuralResponse = useSelector((state: RootState) => selectGetMyInfoOqeRequest(state, xref || ''));
  const oqeNonStructuralResponse = useSelector((state: RootState) => selectRoutingOqe(state, xref || '', processType));
  const oqeStructuralData = oqeStructuralResponse?.data?.oqeField || [];
  const oqeNonStructuralData = oqeNonStructuralResponse?.data || [];

  const isLoading = processType === PROCESS_TYPES.OTHER ? oqeStructuralResponse?.isFetching : oqeNonStructuralResponse?.isFetching;

  const currentRouting = (() => {
    if (processType !== PROCESS_TYPES.OTHER) {
      if (overallData?.overallData?.length) {
        return overallData?.overallData[0].currentRouting;
      }
    }
    return ersDetails?.nextJob;
  })();

  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'));

  const { setRightDrawerPinned, rightDrawerPinned } = React.useContext(AppContext);

  const handleStructuralSignatureFieldChange = React.useCallback((labelName: string, value: string) => {
    setSignatureStructuralForm((previous: PostCpjSignOffParameters) => {
      return {
        ...previous,
        oqeFieldList: {
          oqeField: previous.oqeFieldList.oqeField.map((obj) => {
            if (obj.labelName === labelName) {
              return { ...obj, value: value };
            } else {
              return obj;
            }
          }),
        },
      };
    });
  }, []);

  const handleNonStructuralSignatureFieldChange = React.useCallback(
    (oqe: string, value: any) => {
      setSignatureNonStructuralForm((prev) => {
        return [...prev].map((item) => {
          if (item.oqe === oqe) {
            return { ...item, value: value };
          } else {
            return item;
          }
        });
      });
    },
    [signatureNonStructuralForm.length]
  );

  function handleClose() {
    setOpen(false);
  }

  function handleSignTypeChange(event: React.MouseEvent, value: SignType) {
    setSignatureType(value);
  }

  function getDrawerVariant() {
    if (isMobile) {
      return 'temporary';
    }
    return userPreferencesData?.signRoutingStepDrawerPinned ? 'permanent' : 'temporary';
  }

  function handlePin() {
    const currentValue = userPreferencesData?.signRoutingStepDrawerPinned ?? false;

    setRightDrawerPinned({ isPinned: !currentValue, width: '20rem' });

    dispatch(
      updatePreferences(
        { cancelTokenSource: cancelTokenSource },
        {
          signRoutingStepDrawerPinned: !currentValue,
        }
      )
    );
  }

  function generateStructuralTypeSatFields(list: OqeField[]) {
    console.log([...new Set(list.map((obj) => obj.type))], list);
    return list.map((field) => {
      //CGOLDM-2058 Mobile ERS - Comment vs. Comments Odd Behavior
      if (field.labelName === 'Comments' && signatureType === 'Partial') {
        // console.log("Comments OQE found from oqe dxc service.  Special Case so ignore here and handle specifically in our getComments Area")
        return;
      }

      if (field.dropDown?.length !== 0) {
        return (
          <DropDownStructuralOQE
            oqes={signatureStructuralForm.oqeFieldList.oqeField}
            key={field.labelName}
            fieldObj={field}
            onChange={handleStructuralSignatureFieldChange}
          />
        );
      }

      if (field.radioButton?.length !== 0) {
        return (
          <RadioButtonOQE
            oqes={signatureStructuralForm.oqeFieldList.oqeField}
            key={field.labelName}
            fieldObj={field}
            onChange={handleStructuralSignatureFieldChange}
          />
        );
      }

      if (
        (field.type.toUpperCase() as StructuralFieldTypes) === 'STRING' ||
        (field.type.toUpperCase() as StructuralFieldTypes) === 'DATE' ||
        (field.type.toUpperCase() as StructuralFieldTypes) === 'LIST' ||
        (field.type.toUpperCase() as StructuralFieldTypes) === 'NUMBER'
      ) {
        return (
          <StringOQE
            oqes={signatureStructuralForm.oqeFieldList.oqeField}
            key={field.labelName}
            fieldObj={field}
            onChange={handleStructuralSignatureFieldChange}
          />
        );
      }
    });
  }

  function generateNonStructuralTypeSatFields(list: RoutingTypeOqe[]) {
    return list.map((field) => {
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.TEXTFIELD) {
        return <TextFieldOQE key={field.oqe} fieldObj={field} oqes={signatureNonStructuralForm} onChange={handleNonStructuralSignatureFieldChange} />;
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.NUMBER) {
        return <NumberOQE key={field.oqe} fieldObj={field} oqes={signatureNonStructuralForm} onChange={handleNonStructuralSignatureFieldChange} />;
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.BOOLEAN) {
        return <BooleanOQE key={field.oqe} fieldObj={field} oqes={signatureNonStructuralForm} onChange={handleNonStructuralSignatureFieldChange} />;
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.DROPDOWN) {
        //SIGN_PARTIAL_KICK
        return <DropDownOQE key={field.oqe} fieldObj={field} oqes={signatureNonStructuralForm} onChange={handleNonStructuralSignatureFieldChange} />;
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.DROPDOWN_ENTRY) {
        //SIGN_PARTIAL_KICK
        return (
          <DropDownOQE
            key={field.oqe}
            fieldObj={field}
            oqes={signatureNonStructuralForm}
            onChange={handleNonStructuralSignatureFieldChange}
            freeSolo
          />
        );
      }

      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.BOOLEAN_SINGLE_ENTRY) {
        return (
          <BooleanSingleEntryOQE
            key={field.oqe}
            fieldObj={field}
            oqes={signatureNonStructuralForm}
            onChange={handleNonStructuralSignatureFieldChange}
          />
        );
      }

      if (field.displayType == NON_STRUCTURAL_OQE_TYPES.COLLECTION) {
        return (
          <CollectionOQE
            key={field.oqe}
            fieldObj={field}
            oqes={signatureNonStructuralForm}
            onChange={handleNonStructuralSignatureFieldChange}
            processType={processType}
          />
        );
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.DISPLAY) {
        return <DisplayOQE key={field.oqe} fieldObj={field} />;
      }

      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.ATTACHMENT) {
        return (
          <AttachmentOQE key={field.oqe} fieldObj={field} oqes={signatureNonStructuralForm} onChange={handleNonStructuralSignatureFieldChange} />
        );
      }
    });
  }

  function generateSatSignatureFields(): React.ReactNode {
    if (processType === PROCESS_TYPES.OTHER) {
      return generateStructuralTypeSatFields(signatureStructuralForm?.oqeFieldList.oqeField || []);
    } else {
      return generateNonStructuralTypeSatFields(signatureNonStructuralForm);
    }
  }

  function generatePartialSignatureFields(): React.ReactNode {
    //Ask Sean about Comment length restriction
    if (processType === PROCESS_TYPES.OTHER) {
      return (
        <>
          {generateStructuralTypeSatFields(signatureStructuralForm?.oqeFieldList.oqeField || [])}

          <TextField
            variant='filled'
            label='Comment'
            multiline={true}
            maxRows={2}
            helperText={`${signatureStructuralForm?.comment?.length || 0}/44`}
            inputProps={{ maxLength: 44, style: { textTransform: 'uppercase' } }}
            required={true}
            onChange={(e) => setSignatureStructuralForm({ ...signatureStructuralForm, comment: e.target.value })}
            value={signatureStructuralForm?.comment || ''}
          />
        </>
      );
    }
  }

  function generateKickSignatureFields(): React.ReactNode {
    if (processType === PROCESS_TYPES.OTHER) {
      return generateStructuralTypeSatFields(signatureStructuralForm?.oqeFieldList.oqeField || []);
    }
  }

  function handleSignStructuralRouting() {
    if (signatureStructuralForm) {
      dispatch(
        postErsSignatureSignOff({ cancelTokenSource: cancelTokenSource }, xref || '', {
          ...signatureStructuralForm,
          signoffOption: signatureType,
        })
      ).catch((error) => {
        console.log(error);
      });
    }
  }

  function handleExecuteSign() {
    if (PROCESS_TYPES.OTHER === processType) {
      handleSignStructuralRouting();
    } else {
      handleSignNonStructuralRouting();
    }
  }

  function handleSignNonStructuralRouting() {
    // TODO
    // dispatch(postExecuteSign())
  }

  React.useEffect(() => {
    if (processType === PROCESS_TYPES.OTHER) {
      dispatch(getMyInfoOqe({ cancelTokenSource: cancelTokenSource }, xref || ''))
        .then((data) => {
          setSignatureStructuralForm({
            comment: '',
            signoffOption: 'Sign',
            oqeFieldList: {
              oqeField: (data.oqeField as OqeField[]) || [],
            },
          });
        })
        .catch((error) => {
          console.log(error);
        });
    } else {
      dispatch(getOqe({ cancelTokenSource: cancelTokenSource }, currentRouting || '', processType))
        .then((data) => {
          setSignatureNonStructuralForm(data);
          console.log(data);
        })
        .catch((error) => {
          console.log(error);
        });
    }

    return () => {
      cancelTokenSource.cancel();
    };
  }, [processType]);

  React.useEffect(() => {
    if (userPreferencesData?.signRoutingStepDrawerPinned && !rightDrawerPinned) {
      setRightDrawerPinned({ isPinned: true, width: '20rem' });
    }
  }, [userPreferencesData?.signRoutingStepDrawerPinned]);

  console.log(
    signatureNonStructuralForm,
    'signatureNconStructuralForms',
    signatureNonStructuralForm.map((item) => item.displayType)
  );

  return (
    <Drawer
      hideBackdrop
      open={open}
      variant={getDrawerVariant()}
      onClose={handleClose}
      anchor={'right'}
      PaperProps={{
        sx: { width: isMobile ? '100%' : undefined, height: '100%', overflowY: 'auto' },
      }}
    >
      <CenteredRowDiv id='header'>
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
        <Typography style={{ flex: 1, textAlign: 'left' }} variant='h5'>
          Sign Record
        </Typography>
        {!isMobile ? (
          <IconButton onClick={handlePin}>{userPreferencesData?.signRoutingStepDrawerPinned ? <PushPinIcon /> : <PushPinOutlinedIcon />}</IconButton>
        ) : undefined}
      </CenteredRowDiv>
      <DrawerContainer $width={isMobile ? '100%' : ''}>
        {isLoading === true ? (
          <Skeleton height={'100vh'} width={'100%'} />
        ) : (
          <>
            <Typography style={{ marginTop: '1rem' }} color={'primary.light'} variant='subtitle2'>
              Routing
            </Typography>
            <Typography variant='h6'>{currentRouting}</Typography>
            <Typography style={{ margin: '1rem 0rem' }} variant='body2' color='textSecondary'>
              * Indicates required fields
            </Typography>
            <ToggleButtonGroupWrapped fullWidth color='primary' value={signatureType} exclusive size='small' onChange={handleSignTypeChange}>
              <ToggleButton value='Sign'>SAT</ToggleButton>
              <ToggleButton value='Partial'>PARTIAL</ToggleButton>
              <ToggleButton value='Kick'>KICK</ToggleButton>
            </ToggleButtonGroupWrapped>

            <div style={{ gap: '1.5rem', display: 'flex', flexDirection: 'column', margin: '1.5rem 0rem' }}>
              {signatureType === 'Sign'
                ? generateSatSignatureFields()
                : signatureType === 'Partial'
                ? generatePartialSignatureFields()
                : generateKickSignatureFields()}
            </div>
          </>
        )}
      </DrawerContainer>
      <div style={{ padding: '1rem 1rem' }}>
        <Button variant='contained' fullWidth onClick={handleExecuteSign}>
          Submit
        </Button>
      </div>
    </Drawer>
  );
}
