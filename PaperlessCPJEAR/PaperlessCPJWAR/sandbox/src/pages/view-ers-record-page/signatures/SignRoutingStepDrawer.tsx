import {
  AlertProps,
  alpha,
  AppBar,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Drawer,
  IconButton,
  MenuItem,
  Skeleton,
  styled,
  TextField,
  Theme,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  Tooltip,
  Typography, useMediaQuery, useTheme,
} from '@mui/material';
import React, {useContext, useEffect, useMemo} from 'react';
import CloseIcon from '@mui/icons-material/Close';
import PushPinOutlinedIcon from '@mui/icons-material/PushPinOutlined';
import {useDispatch, useSelector} from 'react-redux';
import {
  ErsDetails,
  ErsInfo,
  LeadInstallRequirements, Log, PolyInstallRequirements,
  RelatedXref, Routing,
  RoutingTypeOqe,
  SignatureWithOQESAndFiller,
  User, ValidateMultipleSignersResponse
} from '../../../model';
import {
  selectAllErrorCodes,
  selectCpjAssignments,
  selectCPJSignatures,
  selectCurrentLayer,
  selectCutChitSignatures,
  selectErsDetails,
  selectErsInfo,
  selectErsLeadInstallRequirements, selectERSOverallSeqData,
  selectErsPolyInstallRequirements,
  selectErsRelatedShielding,
  selectGetMyInfoOqeRequest,
  selectIncomingDrawer,
  selectIncomingReworkRoutings,
  selectIncomingSelectedRouting,
  selectMyInfo,
  selectNumberOfLayers,
  selectNumberOfLeadLayers,
  selectOverrides,
  selectPendingSignatures,
  selectPermissions,
  selectPolyFirstLayerType,
  selectPreferences,
  selectProcessData,
  selectRequiredValidations,
  selectRoutingOqe,
  selectSignDrawerState,
  selectStopLightStatus,
  selectSummaryThicknessData,
  selectUpdateCpjTestConsumable, selectUpdateCpjTestConsumables,
  selectValidateMultipleSignersRequest,
  selectVPartDetail,
} from '../../../redux/selectors';
import {DispatchType, RootState} from '../../../redux/store';
import {useParams} from 'react-router-dom';
import axios from 'axios';
import {
  BUDDYCHECK,
  BURN_JS_RTI_B4,
  CAULK_JS_RTI_C4,
  CORRECTION_FACTOR_VALUES,
  DEFAULT_ERROR_ALERT_MESSAGE,
  DEFAULT_ERROR_ALERT_TITLE,
  DISCARD_CHANGES_MESSAGE,
  DISCARD_CHANGES_TITLE,
  Drawers, ERROR_MESSAGE,
  ERROR_TITLE, FINAL_CPJ_ROUTING, FINAL_DMG_VT_INSP_L6,
  KICK_IDENTIFIER,
  NON_STRUCTURAL_OQE_TYPES, NON_WELD, NQCE, NQCI,
  OQE_COLLECTIONS,
  OTHER_VALUE,
  P1_FILE_RT_FILM_PACKS,
  P1_FINAL_LAYER_VT,
  P1_INT_KICK_CORRECTED,
  P1_INT_LAYER_INSPECTION,
  P1_IS_CONSUMABLE_INSERT_COMPATIBLE,
  P1_RECORDS_REVIEW, P1_ROOT_KICK_CORRECTED,
  P1_RT_VIEWER,
  P1_TACK,
  P1_WELDROOT, P2_BASE_MAT_WELD_BUILD_UP,
  P2_CORRECT_RECORD,
  P2_FINAL_LAYER_VT, P2_RECORDS_REVIEW, P2_REFIT, P2_ROOT_UNSAT_CORRECTED, PIP_TRADE_RTI_P1,
  POLY_CHECK, POLY_FINAL_ERS_ROUTING,
  POLY_LAYER, POLY_PRE,
  PROCESS_TYPES, SHEET_FAB_VT_INSP_F1, SHT_LAND_VT_INSP_L3,
  STRUCT_PENETRANT_MANUFACTURER,
  STRUCT_PENETRANT_TYPE,
  SUBMIT_DISABLE_BG,
  SUBMIT_ENABLE_BG,
  WARNINGS_MESSAGE,
  WARNINGS_TITLE,
  WELDINT_OR_FINAL,
} from '../../../constants/Strings';
import getProcessType, {allLEADTypes, filterComments, getCurrentRouting, isLayeredRouting} from '../../../utils/ers';
import {
  gatherAllProcessData,
  getAllCPJSignatures,
  getCurrentLayer,
  getERSDetails,
  getERSInfo,
  getMyInfoOqe,
  getNumberOfLeadLayers,
  getOqe,
  getPendingSignatures,
  openEditorialDrawer,
  openReworkDrawer,
  postCpjRouting,
  postCpjSignOff,
  postErsSignatureSignOff,
  postExecuteSign,
  setAlertDialogProps,
  setCutChitDrawerOpen,
  setIncomingDrawer,
  setSignDrawerOpen,
  updatePreferences,
  openAlertSnackbar,
  getAttachments,
  getStopLightStatus,
  postPolySignOff,
  postLeadSignOff,
  getThicknessSummary,
  getValidateMultipleSigns,
  postExecuteHybridSign,
  getVPartDetailByCatalogNumber,
} from '../../../redux/actions';
import {
  OqeField,
  PostCpjSignOffParameters,
  PostOtherSignOffParameters,
  PostSignOffParameters
} from '../../../model/ers/ErsSignoff';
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
import {
  checkForDefault,
  checkForErrorAllowNo, checkForSuperUserOverride,
  getOQEsWithAdditionalReqs,
  isOQERequiredBasedOnParent
} from './oqes/additionalRequirements';
import {
  checkForCorrectiveSignAdditionalReqs, checkForFinalSignoffError,
  checkOnLengthAndRounding,
  convertRoutingNameToDesktop,
  disableBasedOnAdditionalReqs,
  doesWelderCountMatch,
  findPendingSigns,
  generateNonStructuralOQEsPayload,
  getIsJointButtWeld,
  getNumberOfStations,
  getOQEPendingPreviousValues,
  getSpecialConditions,
  getUpdatedSequence,
  isCommentRequiredBasedOnOtherKick,
  isOQEDisabled,
  isOqeRequired,
  isSpecialStructuralScenarios as getSpecialStructuralScenarios,
  isSuperUser,
  SpecialConditionsP1Type,
  getStructuralSpecialConditions, deriveSignTypeCorrective, checkForSpecificWeldProcs,
} from './utils';
import {
  enablePtOqe,
  getChildsParent,
  getCollectionMembers,
  getCollectionType,
  getFillersCollection,
  getRelatedXREFAndSeqAtStatusLevel,
  handleF1, validKickOQE,
  verifyValidOQE
} from './helpers';
import {AlertDialog, AlertDialogProps, ThemeProviderContext} from '@d604/origin-ui';
import {
  GatherAllData,
  GetSummaryThicknessDataState,
  Override,
  StopLightStatus
} from '../../../model/internal/Miscellaneous';
import {getDrawerVariant} from '../../../utils/drawers';
import CPJFinalSignoff from './signoff/P2/CPJFinalSignOff';
import {cpjP1NN, cpjP2, isFlexHose, poly} from '../../../utils/processTypeChecks';
import {
  correctedOqeChecks,
  validateInsertTypesAndSizes,
  validateP2,
  validateP2Services
} from './validations/validateP2';
import {validateP1, validateP1Services} from './validations/validateP1';
import {
  validateGapOqes,
  validateLEAD,
  validateLeadServices,
  validatePercentUnbound,
  validateTotalThicknessLeadLayers
} from './validations/validateLEAD';
import {validatePOLY, validatePolyServices, validateTotalThickness} from './validations/validatePOLY';
import {MapCollection} from "../../../model/ers/Ers";
import {SignDrawerValidationProps} from './validations/SignDrawerValidationProps';
import {UserFullNameAndBadge} from "../../../components/user/UserFullNameAndBadge";
import {getFillersName} from "../../../utils/signatures";
import {DRAWER_WIDTH} from "@d604/origin-ui/dist/utils/constants";
import { AppContext } from '../../../utils/LayoutWrapper';
import DateOQE from "./oqes/DateOQE";
import { processErrorByCodeAndLog } from '../../../redux/selectors/errorCodes/errorCodeUtil';
import {CardCommentAdapter} from "../content/RoutingsContent/card/helper/CardCommentAdapter";
import {AccordionRoutingToCardCommentAdapter} from "../content/RoutingsContent/card/helper/AccordionRoutingToCardCommentAdapter";
import {AccordionRouting} from "../../../model/general/AccordionRouting";
import {AccordionAdapter} from "../content/RoutingsContent/accordions/helper/AccordionAdapter";
import {CpjAdapter} from "../content/RoutingsContent/accordions/helper/CpjAdapter";

interface DrawerStyles {
  $width: string;
}

export interface Condition {
  type: 'REPLACE' | 'APPEND' | 'FILTER';
  condition: string;
  values?: string[];
  filter?: string;
}
export interface Conditions {
  conditions: Condition[];
}

export interface ErrorsAndWarnings {
  errors: boolean,
  warnings: boolean,
  superUserStop: boolean,
  skipSnackBar?: boolean
}

const ToggleButtonGroupWrapped = styled(ToggleButtonGroup)(({ theme }) => ({
  // marginTop:'1rem'
  // '&.MuiToggleButtonGroup-root':{
  //     borderRadius:'25px'
  // }
}));

const DrawerContainer = styled('div', {
  shouldForwardProp: (propName: string) => !propName.startsWith('$'),
})<DrawerStyles>(({ $width }) => ({
  width: DRAWER_WIDTH,
  height: '100%',
  overflowY: 'auto',
  padding: '.5rem .25rem 1.5rem 1.5rem',
  scrollbarGutter: 'stable',

}));

type SignType = 'Sign' | 'Partial' | 'Kick' | 'Audit';

type StructuralFieldTypes = 'STRING' | 'DATE' | 'NUMBER' | 'LIST';

interface SignRoutingStepDrawerProps { }

export interface LastOQETriggeredType {
  id: string;
  displayType: 'BOOLEAN' | 'DROPDOWN';
  selection: string;
  children: string[];
}

export interface LastEventTriggeredType {
  collectionCount: number;
  eventObject: null | React.ChangeEvent<HTMLInputElement>;
}

export interface ErrorType {
  [key: string]: string;
}

export type WarningType = ErrorType

export default function SignRoutingStepDrawer({ }: SignRoutingStepDrawerProps) {

  const theme = useTheme()
  const lgDown = useMediaQuery(theme.breakpoints.between("xs", 'lg'))

  const {isFormDirty, setIsFormDirty, setRightDrawerPinned, rightDrawerPinned, isMobile} = useContext(ThemeProviderContext)

  const dispatch: DispatchType = useDispatch();

  const open = useSelector((state: RootState) => selectSignDrawerState(state)) as boolean;
  const setOpen = (open: boolean) => dispatch(setSignDrawerOpen(open));
  const incomingDrawer = useSelector((state: RootState) => selectIncomingDrawer(state));
  const incomingSelectedRouting = useSelector((state: RootState) => selectIncomingSelectedRouting(state));
  const incomingReworkRoutings = useSelector((state: RootState) => selectIncomingReworkRoutings(state));
  const [errors, setErrors] = React.useState<ErrorType>({}); // {key: 'error message'}
  const [warnings, setWarnings] = React.useState<WarningType>({});
  const [isSignOffLoading, setIsSignOffLoading] = React.useState(false);

  const [signatureStructuralForm, setSignatureStructuralForm] = React.useState<PostOtherSignOffParameters>({
    signoffOption: 'Sign',
    oqeFieldList: {
      oqeField: [],
    },
    comment: '',
  });
  const [signatureFlexHoseForm, setSignatureFlexHoseForm] = React.useState<PostOtherSignOffParameters>({
    signoffOption: 'Sign',
    oqeFieldList: {
      oqeField: [],
    },
    comment: '',
  });
  //Spliting oqes into 2 states first one will be without Collections oqes exept Fillers collection
  const [signatureNonStructuralForm, setSignatureNonStructuralForm] = React.useState<RoutingTypeOqe[]>([]);
  const [signatureNonStructuralFormCollections, setSignatureNonStructuralFormCollections] = React.useState<RoutingTypeOqe[]>([]);
  const [nonStructuralComment, setNonStructuralComment] = React.useState('');
  const cancelTokenSource = axios.CancelToken.source();

  let { xref = '' } = useParams();
  xref = xref?.toUpperCase();
  const ersDetailsResponse = useSelector((state: RootState) => selectErsDetails(state, xref || ''));
  const ersDetails = ersDetailsResponse?.data as ErsDetails;
  const hull = ersDetails.hull ?? "";
  const jointNum = ersDetails.jointNum ?? "";
  const cpjAssignmentsData = useSelector(
      (state: RootState) => selectCpjAssignments(state, xref, hull, jointNum)
  )?.data;
  const userPreferencesData = useSelector((state: RootState) => selectPreferences(state))?.data;
  const processType = (ersDetails && getProcessType(ersDetails)) || PROCESS_TYPES.OTHER;
  const routings = ersDetails?.routings || []
  const overallDataResponse = useSelector((state: RootState) => selectProcessData(state, xref || '', ersDetails?.sequence || '', processType));
  const overallData = overallDataResponse?.data as GatherAllData;
  const overallDataComments = overallData?.comments || []
  const overallSeqData = useSelector((state: RootState) => selectERSOverallSeqData(state, xref || ''))?.data;
  const currentRouting = getCurrentRouting(processType, overallData, ersDetails) || '';
  const oqeStructuralResponse = useSelector((state: RootState) => selectGetMyInfoOqeRequest(state, xref || ''));
  const oqeNonStructuralResponse = useSelector((state: RootState) => selectRoutingOqe(state, currentRouting || '', processType));
  const ersInfoResponse = useSelector((state: RootState) => selectErsInfo(state, xref, ersDetails?.sequence));
  const ersInfo = ersInfoResponse?.data as ErsInfo;
  const vPartDetailPart1 = useSelector((state: RootState) => selectVPartDetail(state, ersInfo?.part1 || ''));
  const vPartDetailPart2 = useSelector((state: RootState) => selectVPartDetail(state, ersInfo?.part2 || ''));
  const smc1 = vPartDetailPart1&&vPartDetailPart1[0]?.smc || '';
  const smc2 = vPartDetailPart2&&vPartDetailPart2[0]?.smc || '';

  const signaturesResponse = useSelector((state: RootState) => selectCPJSignatures(state, xref));
  const cpjSignatures = signaturesResponse?.data || []
  const requiredValidations = useSelector((state: RootState) => selectRequiredValidations(state, processType, currentRouting))?.data;

  //PMO-1184 Drop 3 brought the comments logic into this class so that we can use it to later on determine
  //transition from final layer vt on P1 and P2.
  const cpjRoutings: AccordionRouting[] = AccordionAdapter({
    routingsSummary: overallData?.routingsSummary,
    cpjSignatures: cpjSignatures,
    nextJob: ersDetails.nextJob
  })

  const desktopRoutings: AccordionRouting[] = AccordionAdapter({
    ...CpjAdapter(ersDetails, routings || []),
    nextJob: ersDetails.nextJob
  })

  const comments = useMemo(() => {
    const filteredComments = filterComments(ersDetails, overallSeqData || [])

    return [
      ...CardCommentAdapter(filteredComments),
      ...CardCommentAdapter(overallDataComments),
      ...AccordionRoutingToCardCommentAdapter(cpjRoutings),
      ...AccordionRoutingToCardCommentAdapter(desktopRoutings),
    ]
  }, [ersDetails.comments, overallDataComments, routings, cpjSignatures, overallSeqData])

  const allSignatures = (signaturesResponse?.data as SignatureWithOQESAndFiller[]) || [];
  const signatures = allSignatures.filter((item) => item.signature.xrefSeq === ersDetails.sequence);

  const specialConditions: SpecialConditionsP1Type = getSpecialConditions(ersInfo);

  const allErrorCodes = useSelector((state: RootState) => selectAllErrorCodes(state));

  useEffect(() => {
      if (ersInfo?.part1) {
        dispatch(getVPartDetailByCatalogNumber({cancelTokenSource: null}, ersInfo.part1)).catch(Error);
      }
      if (ersInfo?.part2) {
        dispatch(getVPartDetailByCatalogNumber({cancelTokenSource: null}, ersInfo.part2)).catch(Error);
      }
  }, [ersInfo?.part1, ersInfo?.part2, dispatch]);






  useEffect(() => {
    setIsFormDirty(!!signatureNonStructuralForm.find((oqe) => !!oqe?.value && oqe.value !== 'NO' && Object.values(oqe?.value?.[0] || {} )?.every((x) => x !== 'NO')) ||
        !!signatureNonStructuralFormCollections.find((oqe) => !!oqe?.value) ||
        !!signatureStructuralForm.oqeFieldList.oqeField.find((oqe) => !!oqe.value) ||
        !!nonStructuralComment ||
        !!signatureStructuralForm.comment)
  }, [signatureNonStructuralForm, signatureNonStructuralForm, signatureStructuralForm, nonStructuralComment])

  const oqeStructuralData = oqeStructuralResponse?.data?.oqeField || [];
  const oqeNonStructuralData = oqeNonStructuralResponse?.data;

  const parentOQEsWithJSON = React.useRef(new Map());
  const [parentOQEsValues, setParentOQEsValues] = React.useState(new Map());
  const [defaultValues, setDefaultValues] = React.useState(new Map());
  const [parentOQEsDefaults, setParentOQEsDefaults] = React.useState(new Map());
  const disabledFields = React.useRef<string[]>([]);
  // UAT-2320 - Added to address an issue with useEffect in child components resetting defaultValues on children when parent OQE was not changed.
  const lastOQETriggered = React.useRef<LastOQETriggeredType | undefined>();
  const [currentWeldCountValue, setCurrentWeldCountValue] = React.useState<string>('');
  //State used just for regular CPJ kick scenarios where the user chooses code 06 - Other.  A comment is then required.
  const [checkForKickReasonOther, setCheckForKickReasonOther] = React.useState<string>();

  const [rtKickCorrectedOqeValues, setRtKickCorrectedOqeValues] = React.useState(
      new Map([
        ['BLEND_REQUIRED', 'NO'],
        ['BASE_MAT_INDICATION_NOT_FOUND', 'NO'],
      ])
  );

  const [oqesRequiringComment, setOqesRequiringComment] = React.useState<string[]>([]);
  const [confirmationOpen, setConfirmationOpen] = React.useState<boolean>(false);
  const [correctionFactor, setCorrectionFactor] = React.useState<number>(0);
  const [selectCfOpen, setSelectCfOpen] = React.useState(false);
  const [isValidating, setIsValidating] = React.useState(false);

  console.log(signatureNonStructuralFormCollections, 'signatureNonStructuralFormCollections');

  //4/30/23 Added per new reqs for P1 RT ViEWER activation of RT Station Collections based on RT Shot Qual answer.  Defaults to NO.
  const [disableCollections, setDisableCollections] = React.useState(true);

  //  CGOLDM-1872  - added to support keeping track of user oqe events on collection items.  e.g VIS_UNBD_1 vs VIS_UNBD_2.  Since the oqe ids in the tables are not generic (VIS_UNBD) we need
  //  to keep track of what parent collection record was last changed in order to update the correct child collection records.

  const lastEventTriggered = React.useRef<LastEventTriggeredType>({ collectionCount: 0, eventObject: null });
  const warningsRef = React.useRef<WarningType>({});
  const currentLayerResponse = useSelector((state: RootState) => selectCurrentLayer(state, xref, ersDetails?.sequence, processType, currentRouting));
  const currentLayerData = currentLayerResponse?.data || '';
  const routingPendingSign = findPendingSigns(signatures, currentRouting)
  const correctiveSign = signatures && routingPendingSign.length > 0 ? true : false;
  const isJointButtWeld = getIsJointButtWeld(ersInfo);
  const disablePtCondition = signatures && !enablePtOqe(signatures, specialConditions);
  const polyFirstLayerReponse = useSelector((state: RootState) => selectPolyFirstLayerType(state, xref, ersDetails?.sequence));
  const polyFirstLayer = polyFirstLayerReponse?.data || '';
  const leadInstallRequirementsResponse = useSelector((state: RootState) => selectErsLeadInstallRequirements(state, xref, ersDetails?.sequence));
  const leadInstallRequirements = leadInstallRequirementsResponse?.data as LeadInstallRequirements;
  const numberOfLayersResponse = useSelector((state: RootState) => selectNumberOfLeadLayers(state, xref, ersDetails.sequence));
  const relatedXrefsReponse = useSelector((state: RootState) => selectErsRelatedShielding(state, xref));
  const relatedXrefs: RelatedXref[] | undefined = relatedXrefsReponse?.data?.relatedXref
  const level4Related = relatedXrefs?.filter((related) => related.level === "4") || []
  const numberOfLayers = useSelector((state: RootState) => selectNumberOfLayers(state))
  // disable partial sign button on all P1 routings except for records review, and on all flex hose and flex hose install routings
  const correctiveSignType = deriveSignTypeCorrective(currentRouting, signatures, correctiveSign);
  //debugger
  const isSatDisabled =  (correctiveSign && (correctiveSignType !== "S" && correctiveSignType !== "P"))
  //TODO1184 may need to add partial and kick disabled on refit for p1 and 278
  const isPartialDisabled = ((processType === PROCESS_TYPES.P1 && currentRouting !== P1_RECORDS_REVIEW) || (processType === PROCESS_TYPES.FLEXHOSE || processType === PROCESS_TYPES.FLEXHOSEI) || (processType === PROCESS_TYPES.P2 && (currentRouting === P2_REFIT || currentRouting === P2_CORRECT_RECORD || currentRouting === BUDDYCHECK))) ||  (correctiveSign && correctiveSignType !== "Z") ? true : false
  const isKickDisabled = (processType === PROCESS_TYPES.P2 && (currentRouting === P2_BASE_MAT_WELD_BUILD_UP || currentRouting === P2_REFIT || currentRouting === P2_CORRECT_RECORD)) || correctiveSign

  //If we are on a corrective sign and the sign that was kicked was a partial, default to partial, else always default to SAT sign
  const initialSignTypeSelection = correctiveSignType === 'Z' ? 'Partial' : 'Sign'
  const [signatureType, setSignatureType] = React.useState<SignType>(initialSignTypeSelection);

  const userInfo = useSelector((state: RootState) => selectMyInfo(state))?.data as User;
  const pendingSignaturesResponse = useSelector((state: RootState) => selectPendingSignatures(state, xref, ersDetails.sequence));
  const pendingSignatures = pendingSignaturesResponse?.data;
  const permissions = useSelector((state: RootState) => selectPermissions(state, processType));
  const isSuper = permissions?.data ? isSuperUser(permissions?.data) : false;
  const overridesState = useSelector((state: RootState) => selectOverrides(state, xref || "", ersDetails.sequence, processType));
  const overrides: Override[] = overridesState?.data;
  const stopLightResponse = useSelector((state: RootState) => selectStopLightStatus(state, xref, ersDetails.sequence));
  const stopLightStatus = stopLightResponse?.data;

  const polyBayReqsResponse = useSelector((state: RootState) => selectErsPolyInstallRequirements(state, xref || "", ersDetails.sequence));
  const polyBayReqData = polyBayReqsResponse?.data

  const thicknessSummaryRequest = useSelector<RootState, GetSummaryThicknessDataState>(
      (state: RootState) => selectSummaryThicknessData(state, xref, ersDetails.sequence)
  );
  const thicknessSummaryData = thicknessSummaryRequest?.data;

  const multipleSignersData = useSelector((state: RootState) => selectValidateMultipleSignersRequest(state, xref, ersDetails.sequence, processType, currentRouting, userInfo?.badge))?.data

  const consInsData = useSelector((state: RootState) =>  selectUpdateCpjTestConsumables(state, ersDetails?.weldProcs || []))?.map((consState) => consState?.data).filter(Boolean)

  //Filter out based on the current routing and if it is a Pending.


  const generalLoader = !!ersInfoResponse?.isFetching || !ersInfoResponse || !!ersDetailsResponse?.isFetching || !ersDetailsResponse;
  const isLoading =
      (processType === PROCESS_TYPES.OTHER
          ? !!oqeStructuralResponse?.isFetching || !oqeStructuralResponse
          : !!oqeNonStructuralResponse?.isFetching ||
          !oqeNonStructuralResponse ||
          !!signaturesResponse?.isFetching ||
          !signaturesResponse ||
          !!overallDataResponse?.isFetching ||
          !overallDataResponse ||
          !!currentLayerResponse?.isFetching ||
          !!polyFirstLayerReponse?.isFetching ||
          !!numberOfLayersResponse?.isFetching ||
          !!relatedXrefsReponse?.isFetching ||
          !!pendingSignaturesResponse?.isFetching ||
          !pendingSignaturesResponse ||
          !!leadInstallRequirementsResponse?.isFetching) || generalLoader;

  const isCommentRequired = isCommentRequiredBasedOnOtherKick(signatureNonStructuralForm) || oqesRequiringComment.length > 0;

  const isSubmitDisabled =
      PROCESS_TYPES.OTHER === processType
          ? isStructuralSubmitDisabled(signatureStructuralForm, signatureType)
          : isNonStructuralSubmitDisabled(
          signatureNonStructuralForm,
          signatureNonStructuralFormCollections,
          signatureType,
          nonStructuralComment,
          currentRouting,
          signatures,
          rtKickCorrectedOqeValues,
          ersInfo,
          currentLayerData,
          currentWeldCountValue,
          isJointButtWeld,
          processType,
          isCommentRequired,
          correctiveSign,
          polyFirstLayer,
          leadInstallRequirements,
          disableCollections,
          relatedXrefs,
          userInfo?.badge,
          isSuper,
          multipleSignersData,
          disableOqeChecks,
          smc1,
          smc2
          );

  React.useEffect(() => {
    warningsRef.current = warnings;
  }, [warnings]);

  React.useEffect(() => {
    if (ersDetails && processType) {
      dispatch(getPendingSignatures({cancelTokenSource: null}, xref || '', ersDetails.sequence)).catch(Error);
    }
  }, [ersDetails,processType, open])

  React.useEffect(() => {

    if (signatureNonStructuralForm) {
      let i;
      for (i of signatureNonStructuralForm) {
        if (disabledFields.current.includes(i.oqe)) {
          checkForDefault(i, true, defaultValues, setDefaultValues, parentOQEsWithJSON, parentOQEsDefaults, setParentOQEsDefaults, parentOQEsValues);
        } else {
          checkForDefault(i, false, defaultValues, setDefaultValues, parentOQEsWithJSON, parentOQEsDefaults, setParentOQEsDefaults, parentOQEsValues);
        }
      }
    }

    if (signatureNonStructuralFormCollections) {
      let i;
      for (i of signatureNonStructuralFormCollections) {
        if (disabledFields.current.includes(i.oqe)) {
          checkForDefault(i, true, defaultValues, setDefaultValues, parentOQEsWithJSON, parentOQEsDefaults, setParentOQEsDefaults, parentOQEsValues);
        } else {
          checkForDefault(i, false, defaultValues, setDefaultValues, parentOQEsWithJSON, parentOQEsDefaults, setParentOQEsDefaults, parentOQEsValues);
        }
      }
    }
  }, [parentOQEsValues, open]);

  useEffect(() => {
    if (open && incomingDrawer !== Drawers.NONE) {
      handleCloseDrawer();
    }
  }, [open, incomingDrawer, dispatch]);

  function handleCancelClick() {
    const alertDialogProps: AlertDialogProps = {
      open: false,
      onClose: () => { },
    };
    dispatch(setAlertDialogProps(alertDialogProps));
    dispatch(setIncomingDrawer(Drawers.NONE));
  }

  function handleWarningCancelClick() {
    setWarnings({});

    const alertDialogProps: AlertDialogProps = {
      open: false,
      onClose: () => { },
    };
    dispatch(setAlertDialogProps(alertDialogProps));
  }

  function handleCloseDrawer() {
    if (isFormDirty) {
      const alertDialogProps: AlertDialogProps = {
        title: DISCARD_CHANGES_TITLE,
        message: DISCARD_CHANGES_MESSAGE,
        open: true,
        onClose: handleCancelClick,
        action: 'Cancel',
        secondaryAction: 'Discard',
        onAction: handleCancelClick,
        onSecondaryAction: handleClose,
        variant: 'warning',
      };
      dispatch(setAlertDialogProps(alertDialogProps));
    } else {
      handleClose();
    }
  }

  function handleClose() {
    setSignatureType('Sign');
    setSignatureStructuralForm({
      signoffOption: 'Sign',
      oqeFieldList: {
        oqeField: [],
      },
      comment: '',
    });
    setErrors({});
    setWarnings({});
    setSignatureNonStructuralForm([]);
    setSignatureNonStructuralFormCollections([]);
    setNonStructuralComment('');
    setParentOQEsDefaults(new Map());
    setParentOQEsValues(new Map());
    setCurrentWeldCountValue('');
    setDefaultValues(new Map())
    setRightDrawerPinned(undefined);
    setOpen(false);
    if (incomingDrawer !== Drawers.NONE) {
      switch (incomingDrawer) {
        case Drawers.REWORK:
          dispatch(openReworkDrawer(incomingSelectedRouting, incomingReworkRoutings));
          break;
        case Drawers.CUT_CHIT:
          dispatch(setCutChitDrawerOpen(true));
          break;
        case Drawers.EDITORIAL:
          dispatch(openEditorialDrawer(incomingSelectedRouting));
          break;
      }
      dispatch(setIncomingDrawer(Drawers.NONE));
    }
  }

  const handleStructuralSignatureFieldChange = React.useCallback((labelName: string, value: string, secondaryValue?: string) => {
    setSignatureStructuralForm((previous: PostOtherSignOffParameters) => {
      return {
        ...previous,
        oqeFieldList: {
          oqeField: previous.oqeFieldList.oqeField.map((obj) => {
            if (obj.labelName === labelName) {
              return { ...obj, value: value, secondaryValue: secondaryValue};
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

  console.log(oqesRequiringComment, 'oqesRequiringCommentoqesRequiringCommentoqesRequiringCommentoqesRequiringComment');

  const handleNonStructuralSignatureFieldChangeCollections = React.useCallback(
      (oqe: string, value: any) => {
        setSignatureNonStructuralFormCollections((prev) => {
          return [...prev].map((item) => {
            if (item.oqe === oqe) {
              return { ...item, value: value };
            } else {
              return item;
            }
          });
        });
      },
      [signatureNonStructuralFormCollections.length]
  );

  function handleSignTypeChange(event: React.MouseEvent, value: SignType) {
    if(value){
      setSignatureType(value);
      setErrors({});
      setWarnings({});
    }
  }

  function handlePin() {
    const currentValue = rightDrawerPinned?.isPinned;
    setRightDrawerPinned({ isPinned: !currentValue });
  }

  function generateStructuralTypeSatFields(list: OqeField[]) {
    return list.map((field) => {

      //CGOLDM-2058 Mobile ERS - Comment vs. Comments Odd Behavior
      if (field.labelName === 'Comments' && signatureType === 'Partial') {
        // console.log("Comments OQE found from oqe dxc service.  Special Case so ignore here and handle specifically in our getComments Area")
        return;
      }

      if (field.dropDown !== null && field.dropDown !== undefined && field.dropDown?.length !== 0) {
        return <DropDownStructuralOQE oqes={signatureStructuralForm.oqeFieldList.oqeField} key={field.labelName} fieldObj={field} onChange={handleStructuralSignatureFieldChange} />;
      }

      if (field.radioButton !== null && field.radioButton !== undefined && field.radioButton?.length !== 0) {
        return <RadioButtonOQE oqes={signatureStructuralForm.oqeFieldList.oqeField} key={field.labelName} fieldObj={field} onChange={handleStructuralSignatureFieldChange} />;
      }

      return <StringOQE oqes={signatureStructuralForm.oqeFieldList.oqeField} key={field.labelName} fieldObj={field} onChange={handleStructuralSignatureFieldChange} />;
    });
  }
  console.log("ROUTING PENDING SIGN: ", routingPendingSign)

  function disableOqeChecks(field: RoutingTypeOqe) {
    //Define any conditions for which to disable an OQE here. Functions must have no inputs
    //and return a boolean for whether or not the condition is met (True = disable the OQE)

    const disableOQEChecks = [
      //Check for additional reqs
      () => {

        return disableBasedOnAdditionalReqs(field, disabledFields, parentOQEsWithJSON, parentOQEsValues);
      },

      //Check for corrective sign
      () => {
        return correctiveSign && checkForCorrectiveSignAdditionalReqs(field);
      },

      () => {
        return (field.oqe === 'THICKESS_MEM_1' || field.oqe === 'THICKESS_MEM_2') && checkForSpecificWeldProcs(field, signatureNonStructuralForm)
      },
      //commented out 3/7/23
      // //Check for rt kick corrected station name
      // () => {
      //   return (oqeRecord.oqe === "STATION_NAME" && currentRouting === "RT KICK REWORK");
      // },

      //Check for compatible consumable insert for butt welds
      () => {
        const isRightRouting = currentRouting === P1_TACK || currentRouting === P1_WELDROOT;
        const isRightOQE = field.oqe === P1_IS_CONSUMABLE_INSERT_COMPATIBLE;
        const isConditionFulfilled = !isJointButtWeld;
        return isRightRouting && isRightOQE && isConditionFulfilled;
      },
      () => {
        return currentRouting === P1_FINAL_LAYER_VT && field.oqe === 'ACCESSIBLE_FOR_PT' && disablePtCondition;
      },
      () => { //If we are on non weld routing for FLEX HOSE (BUILD or INSTALL), we need to disable the VENDOR_HOSE oqe if you are not a super user
        return processType === PROCESS_TYPES.FLEXHOSEI && currentRouting === NON_WELD && field.oqe === 'VENDOR_HOSE' && !isSuper
      }

      // () => {
      //   return (currentRouting === P1_FINAL_LAYER_VT && oqeRecord.oqe === "RT_REPAIR_20_MIN" && disableRtRepairCondition)
      // },
    ];

    return disableOQEChecks
  }

  function generateNonStructuralTypeSatFields(list: RoutingTypeOqe[], handleNonStructuralSignatureFieldChangeCollections?: (oqe: string, value: any) => void) {

    const collectionTitleTracker = {}

    return list.map((field) => {
      // const uniqueOQEName = childMember ? (oqeRecord.oqe + "_" + collectionCount) : oqeRecord.oqe; //If this is a childMember OQE then the UI component needs to be tagged with count/layer to make it unique.
      if (
          !verifyValidOQE(
              signatureType,
              field,
              currentRouting,
              signatures,
              rtKickCorrectedOqeValues,
              ersInfo,
              currentLayerData,
              currentWeldCountValue,
              isJointButtWeld,
              processType,
              polyFirstLayer,
              leadInstallRequirements,
              disableCollections,
              relatedXrefs,
              userInfo?.badge,
              isSuper,
              multipleSignersData
          )
      ) {
        return;
      }
      //TODO make sure to handle collection
      // const uniqueOQEName = collectionCount ? (field.oqe + "_" + collectionCount) : field.oqe;
      // if (childsHasParent.length > 0 && field.displayType !== "COLLECTION") {
      //   return;
      //   // console.log("Child OQE recognized, do not treat as regular OQE record: " + JSON.stringify(oqeRecord.oqe))
      // }

      const uniqueOQEName = field.oqe;


      const previousOQEValue = getOQEPendingPreviousValues(field.oqe, routingPendingSign || []);



      //previousOQEValue works for all cases except for Fillers Collection.
      //With Fillers Collection we have to drill down one more level to fillers table and
      // initialize previous fillers data oqe correctly to be passed on to SignFillers display component.
      const previousFillers = (field.oqe === "FILLERS_COLLECTION" && routingPendingSign?.length > 0) ? getFillersCollection(routingPendingSign, processType) : {};

      const disableComponent: boolean = isOQEDisabled(disableOqeChecks(field));

      const displayCollectionLayer = getCollectionLayer(field, list, collectionTitleTracker);

      //If this is a childMember OQE then the UI component needs to be tagged with count/layer to make it unique
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.TEXTFIELD) {
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <TextFieldOQE
                  previousOQEValue={previousOQEValue}
                  setErrors={setErrors}
                  errors={errors}
                  fieldObj={field}
                  disableComponent={disableComponent}
                  oqes={signatureNonStructuralForm}
                  onChange={handleNonStructuralSignatureFieldChangeCollections ? handleNonStructuralSignatureFieldChangeCollections : handleNonStructuralSignatureFieldChange}
                  parentOQEsValues={parentOQEsValues}
                  setParentOQEsValues={setParentOQEsValues}
                  parentOQEsWithJSON={parentOQEsWithJSON}
                  defaultValues={defaultValues}
                  setDefaultValues={setDefaultValues}
                  parentOQEsDefaults={parentOQEsDefaults}
                  setParentOQEsDefaults={setParentOQEsDefaults}
                  lastOQETriggered={lastOQETriggered}
                  id={uniqueOQEName}
                  isValidating={isValidating}
                  ersInfo={ersInfo}
              />
            </div>
        );
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.NUMBER) {
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <NumberOQE
                  previousOQEValue={previousOQEValue}
                  defaultValues={defaultValues}
                  setDefaultValues={setDefaultValues}
                  parentOQEsDefaults={parentOQEsDefaults}
                  setParentOQEsDefaults={setParentOQEsDefaults}
                  id={uniqueOQEName}
                  setCurrentWeldCountValue={setCurrentWeldCountValue}
                  setErrors={setErrors}
                  errors={errors}
                  fieldObj={field}
                  oqes={signatureNonStructuralForm}
                  onChange={handleNonStructuralSignatureFieldChangeCollections ? handleNonStructuralSignatureFieldChangeCollections : handleNonStructuralSignatureFieldChange}
                  disableComponent={disableComponent}
                  lastOQETriggered={lastOQETriggered}
                  lastEventTriggered={lastEventTriggered}
                  isValidating={isValidating}
              />
            </div>
        );
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.BOOLEAN) {
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <BooleanOQE
                  previousOQEValue={previousOQEValue}
                  parentOQEsValues={parentOQEsValues}
                  setParentOQEsValues={setParentOQEsValues}
                  parentOQEsWithJSON={parentOQEsWithJSON}
                  setParentOQEsDefaults={setParentOQEsDefaults}
                  setErrors={setErrors}
                  errors={errors}
                  id={uniqueOQEName}
                  fieldObj={field}
                  oqes={signatureNonStructuralForm}
                  onChange={handleNonStructuralSignatureFieldChangeCollections ? handleNonStructuralSignatureFieldChangeCollections : handleNonStructuralSignatureFieldChange}
                  disableComponent={disableComponent}
                  defaultValues={defaultValues}
                  setDefaultValues={setDefaultValues}
                  processType={processType}
                  setDisableCollections={setDisableCollections}
                  lastEventTriggered={lastEventTriggered}
                  parentOQEsDefaults={parentOQEsDefaults}
                  setRtKickCorrectedOqeValues={setRtKickCorrectedOqeValues}
                  multipleSignersData={multipleSignersData}
                  isValidating={isValidating}
              />
            </div>
        );
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.DROPDOWN) {
        //SIGN_PARTIAL_KICK
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <DropDownOQE
                  isSuperUser={isSuper}
                  isPartialSignature={signatureType === "Partial"}
                  previousOQEValue={previousOQEValue}
                  setErrors={setErrors}
                  errors={errors}
                  specialConditions={specialConditions}
                  fieldObj={field}
                  oqes={signatureNonStructuralForm}
                  onChange={handleNonStructuralSignatureFieldChangeCollections ? handleNonStructuralSignatureFieldChangeCollections : handleNonStructuralSignatureFieldChange}
                  setCheckForKickReasonOther={setCheckForKickReasonOther}
                  parentOQEsValues={parentOQEsValues}
                  setParentOQEsValues={setParentOQEsValues}
                  parentOQEsWithJSON={parentOQEsWithJSON}
                  defaultValues={defaultValues}
                  setDefaultValues={setDefaultValues}
                  parentOQEsDefaults={parentOQEsDefaults}
                  lastOQETriggered={lastOQETriggered}
                  setParentOQEsDefaults={setParentOQEsDefaults}
                  id={uniqueOQEName}
                  leadTrade={ersDetails?.Info.leadTrade || ''}
                  disableComponent={disableComponent}
                  setOqesRequiringComment={setOqesRequiringComment}
                  oqesRequiringComment={oqesRequiringComment}
                  leadInstallReqObj={leadInstallRequirements}
                  processType={processType}
                  isValidating={isValidating}
                  currentRouting={currentRouting}
                  weldProcs={ersDetails?.weldProcs}
              />
            </div>
        );
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.DROPDOWN_ENTRY) {
        //SIGN_PARTIAL_KICK
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <DropDownOQE
                  previousOQEValue={previousOQEValue}
                  setErrors={setErrors}
                  errors={errors}
                  specialConditions={specialConditions as SpecialConditionsP1Type}
                  fieldObj={field}
                  oqes={signatureNonStructuralForm}
                  onChange={handleNonStructuralSignatureFieldChangeCollections ? handleNonStructuralSignatureFieldChangeCollections : handleNonStructuralSignatureFieldChange}
                  setCheckForKickReasonOther={setCheckForKickReasonOther}
                  parentOQEsValues={parentOQEsValues}
                  setParentOQEsValues={setParentOQEsValues}
                  parentOQEsWithJSON={parentOQEsWithJSON}
                  defaultValues={defaultValues}
                  setDefaultValues={setDefaultValues}
                  parentOQEsDefaults={parentOQEsDefaults}
                  lastOQETriggered={lastOQETriggered}
                  setParentOQEsDefaults={setParentOQEsDefaults}
                  id={uniqueOQEName}
                  leadTrade={ersDetails?.Info.leadTrade || ''}
                  freeSolo
                  disableComponent={disableComponent}
                  setOqesRequiringComment={setOqesRequiringComment}
                  oqesRequiringComment={oqesRequiringComment}
                  processType={processType}
                  isValidating={isValidating}
                  currentRouting={currentRouting}
              />
            </div>
        );
      }

      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.BOOLEAN_SINGLE_ENTRY) {
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <BooleanSingleEntryOQE
                  previousOQEValue={previousOQEValue}
                  setErrors={setErrors}
                  errors={errors}
                  fieldObj={field}
                  oqes={signatureNonStructuralForm}
                  onChange={handleNonStructuralSignatureFieldChangeCollections ? handleNonStructuralSignatureFieldChangeCollections : handleNonStructuralSignatureFieldChange}
                  isValidating={isValidating}
              />
            </div>
        );
      }

      if (field.displayType == NON_STRUCTURAL_OQE_TYPES.COLLECTION) {
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <CollectionOQE
                  cpjAssignmentsData={cpjAssignmentsData}
                  fieldObj={field}
                  oqes={signatureNonStructuralForm}
                  onChange={handleNonStructuralSignatureFieldChangeCollections ? handleNonStructuralSignatureFieldChangeCollections : handleNonStructuralSignatureFieldChange}
                  processType={processType}
                  previousFillers={previousFillers}
                  errors={errors}
                  setErrors={setErrors}
                  ersInfo={ersInfo}
                  isValidating={isValidating}
                  signatures={signatures}
              />
            </div>
        );
      }
      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.DISPLAY) {
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <DisplayOQE fieldObj={field} id={uniqueOQEName} previousOQEValue={previousOQEValue} defaultValues={defaultValues}
                          lastOQETriggered={lastOQETriggered} onChange={handleNonStructuralSignatureFieldChange} setDefaultValues={setDefaultValues} numberOfLayers={numberOfLayers} processType={processType}/>
            </div>
        );
      }

      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.ATTACHMENT) {
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <AttachmentOQE
                  processType={processType}
                  fieldObj={field}
                  oqes={signatureNonStructuralForm}
                  onChange={handleNonStructuralSignatureFieldChangeCollections ? handleNonStructuralSignatureFieldChangeCollections : handleNonStructuralSignatureFieldChange}
                  isValidating={isValidating}
              />
            </div>
        );
      }

      if (field.displayType === NON_STRUCTURAL_OQE_TYPES.DATE) {
        return (
            <div key={field.oqe}>
              {displayCollectionLayer}
              <DateOQE
                  previousOQEValue={previousOQEValue}
                  setErrors={setErrors}
                  errors={errors}
                  fieldObj={field}
                  disableComponent={disableComponent}
                  oqes={signatureNonStructuralForm}
                  onChange={handleNonStructuralSignatureFieldChangeCollections ? handleNonStructuralSignatureFieldChangeCollections : handleNonStructuralSignatureFieldChange}
                  parentOQEsValues={parentOQEsValues}
                  setParentOQEsValues={setParentOQEsValues}
                  parentOQEsWithJSON={parentOQEsWithJSON}
                  defaultValues={defaultValues}
                  setDefaultValues={setDefaultValues}
                  parentOQEsDefaults={parentOQEsDefaults}
                  setParentOQEsDefaults={setParentOQEsDefaults}
                  lastOQETriggered={lastOQETriggered}
                  id={uniqueOQEName}
                  isValidating={isValidating}
              />
            </div>
        );
      }
    });
  }

  function generateSatSignatureFields(): React.ReactNode {
    if (processType === PROCESS_TYPES.OTHER) {
      return generateStructuralTypeSatFields(signatureStructuralForm?.oqeFieldList.oqeField || []);
    } else {
      return generateNonStructuralTypeSatFields(signatureNonStructuralForm.filter((oqe) => oqe.displayType !== 'ATTACHMENT'));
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
                //multiline={true}
                //maxRows={2}
                helperText={`${signatureStructuralForm?.comment?.length || 0}/44`}
                inputProps={{ maxLength: 44, style: { textTransform: 'uppercase' }}}
                required={true}
                onChange={(e) => setSignatureStructuralForm({ ...signatureStructuralForm, comment: e.target.value })}
                value={signatureStructuralForm?.comment || ''}
            />
          </>
      );
    } else {
      return generateNonStructuralTypeSatFields(signatureNonStructuralForm.filter((oqe) => oqe.displayType !== 'ATTACHMENT'));
    }
  }

  function generateKickSignatureFields(): React.ReactNode {
    if (processType === PROCESS_TYPES.OTHER) {
      return generateStructuralTypeSatFields(signatureStructuralForm?.oqeFieldList.oqeField || []);
    } else {
      return generateNonStructuralTypeSatFields(signatureNonStructuralForm.filter((oqe) => oqe.displayType !== 'ATTACHMENT'));
    }
  }

  function handleCloseAlertDialog() {
    const alertDialogProps: AlertDialogProps = {
      open: false,
      onClose: () => { },
    };
    dispatch(setAlertDialogProps(alertDialogProps));
  }

  const alertDialogProps: AlertDialogProps = {
    title: '',
    message: '',
    open: true,
    onClose: handleCloseAlertDialog,
    variant: 'error',
    action: 'Close',
  };

  function isStructuralPayloadValid() {
    if (signatureType === 'Partial' && !signatureStructuralForm.comment) return false;
    setIsValidating(true);
    let valid: boolean = true;
    signatureStructuralForm.oqeFieldList.oqeField.forEach((oqe) => {

      const structuralErrors = getStructuralSpecialConditions(currentRouting, oqe, signatureStructuralForm);

      if (structuralErrors === STRUCT_PENETRANT_MANUFACTURER) {
        valid = valid && false;
        alertDialogProps.title = 'OQE Error (Penetrant Manufacturer)';
        alertDialogProps.message = `PT Applicable Procedures requires a Penetrant Manufacturer to be entered.`;
      }
      else if (structuralErrors === STRUCT_PENETRANT_TYPE) {
        valid = valid && false;
        alertDialogProps.title = 'OQE Error (Penetrant Type)';
        alertDialogProps.message = `PT Applicable Procedures requires a Penetrant Type to be selected.`;
      }
      else if (structuralErrors === OTHER_VALUE) {
        valid = valid && false;
        alertDialogProps.title = 'OQE Error (Other Applicable Procedure)';
        alertDialogProps.message = `Please specify value for Other Applicable Procedure.`;
      }

      if (oqe.type.toUpperCase() === 'NUMBER' || oqe.correctionFactor === 'T' || parseInt(oqe.precision) > 0 || oqe.roundValue === 'T') {
        if (oqe.value.endsWith('.')) {
          valid = valid && false;
          alertDialogProps.title = 'OQE Error';
          alertDialogProps.message = `The oqe ${oqe.labelName} ends in a decimal with no number after it. Please remove the decimal point or add numbers.`;
        }
        const currentPercision = oqe.value.split('.')?.[1];
        const trueLength = parseInt(oqe.length) - parseInt(oqe.precision);

        if (!currentPercision) {
          if (oqe.value.length <= trueLength) {
            valid = valid && true;
          } else {
            alertDialogProps.title = 'OQE Error';
            alertDialogProps.message = `Not enough space was left for precision for the oqe ${oqe.labelName}. Please leave ${parseInt(oqe.precision) + 1} spaces after the whole number for precision.`;
            valid = valid && false;
          }
        }

        if (parseInt(oqe.precision) > 0) {
          if (currentPercision && currentPercision.length > parseInt(oqe.precision)) {
            alertDialogProps.title = 'OQE Error';
            alertDialogProps.message = `Precision was incorrect for the oqe ${oqe.labelName}. The correct precision is ${oqe.precision}.`;
            valid = valid && false;
          }
        }
      }
    });
    setIsValidating(false);
    !valid && dispatch(setAlertDialogProps(alertDialogProps));

    return valid;
  }

  function executeStructuralSign() {
    dispatch(
        postErsSignatureSignOff({ forceRefresh: true, cancelTokenSource: cancelTokenSource }, xref || '', {
          ...signatureStructuralForm,
          signoffOption: signatureType,
          oqeFieldList: {oqeField: signatureStructuralForm.oqeFieldList.oqeField.map(oqe => oqe.value === "Other" ? {...oqe, value: oqe?.secondaryValue || oqe?.value, secondaryValue: undefined} as OqeField : {...oqe, secondaryValue: undefined})}
        })
    )
        .then((data) => {
          dispatch(getERSDetails({ forceRefresh: true, cancelTokenSource: null }, xref)).catch(Error);
          dispatch(getERSInfo({ forceRefresh: true, cancelTokenSource: null }, xref, ersDetails?.sequence)).catch(Error);

          handleClose();
          handleCloseAlertDialog();
          const alertProps: AlertProps = {
            severity: 'success',
          };
          dispatch(openAlertSnackbar('Signature submitted!', alertProps));
        })
        .catch((error) => {
          const message = error?.message;
          alertDialogProps.title = DEFAULT_ERROR_ALERT_TITLE;
          alertDialogProps.message = message ? message : DEFAULT_ERROR_ALERT_MESSAGE;
          dispatch(setAlertDialogProps(alertDialogProps));
          console.log(error, 'error');
        });
  }

  //PMO-798 - FLEXHOSE
  function executeFlexHoseCPJSignService(){
    const correctiveSign = routingPendingSign?.length > 0 ? true : false;

    let newStopLightStatus = "FLEXHOSE_UPDATE"
    if(overallData?.overallData?.length === 0){
      newStopLightStatus = "FLEXHOSE_INIT"
    }

    const visibleSignatureNonStructuralForm = signatureNonStructuralForm.filter((sig) => {
      return verifyValidOQE(
          signatureType,
          sig,
          currentRouting,
          signatures,
          rtKickCorrectedOqeValues,
          ersInfo,
          currentLayerData,
          currentWeldCountValue,
          isJointButtWeld,
          processType,
          polyFirstLayer,
          leadInstallRequirements,
          disableCollections,
          relatedXrefs,
          userInfo?.badge,
          isSuper,
          multipleSignersData
      );
    });

    const visibleSignatureNonStructuralFormCollections = signatureNonStructuralFormCollections.filter((sig) => {
      return verifyValidOQE(
          signatureType,
          sig,
          currentRouting,
          signatures,
          rtKickCorrectedOqeValues,
          ersInfo,
          currentLayerData,
          currentWeldCountValue,
          isJointButtWeld,
          processType,
          polyFirstLayer,
          leadInstallRequirements,
          disableCollections,
          relatedXrefs
      );
    });
    const payload = generateNonStructuralOQEsPayload(
        visibleSignatureNonStructuralForm,
        visibleSignatureNonStructuralFormCollections,
        nonStructuralComment,
        ersDetails,
        ersInfo,
        userInfo,
        signatureType,
        correctiveSign,
        overallData.overallData,
        numberOfLayers,
        processType,
        currentRouting,
        polyFirstLayer,
        newStopLightStatus,
        currentLayerData,
        pendingSignatures,
        allSignatures,
        thicknessSummaryData,
        leadInstallRequirements,
        level4Related,
        multipleSignersData
    );
    if (typeof payload === 'string') {
      alertDialogProps.title = ERROR_TITLE;
      alertDialogProps.message = payload;
      alertDialogProps.action = 'Close';
      alertDialogProps.variant = 'error';
      dispatch(setAlertDialogProps(alertDialogProps));
      return;
    }
    setIsSignOffLoading(true);

    dispatch(postExecuteHybridSign({ cancelTokenSource: null, forceRefresh: true }, payload))
        .then(async (data) => {
          const newRouting = data;
          //let isPostCpjRoutingExecuted = false;
          //!isPostCpjRoutingExecuted &&
          if ((signatureType === 'Sign' || signatureType === 'Kick')) {

            executeFlexHoseDXCSign(newRouting);


          } // if it is a partial sign we do not want to call the sign to desktop, we have already called the postExecuteHybridSign, so reload the xref
          else {
            setIsSignOffLoading(false);

            await dispatchReloadServices(newRouting)

            handleClose();
            handleCloseAlertDialog();
            const alertProps: AlertProps = {
              severity: 'success',
            };
            dispatch(openAlertSnackbar('Signature submitted!', alertProps));
          }

        })
        .catch((error) => {
          const errorMessage = error?.response?.data?.message;
          // if 403 or 409 display message from server
          if(error?.response?.status === 403 || error?.response?.status === 409){
            alertDialogProps.title = DEFAULT_ERROR_ALERT_TITLE;
            alertDialogProps.message = errorMessage;
          }
          else{
            alertDialogProps.title = DEFAULT_ERROR_ALERT_TITLE;
            alertDialogProps.message = DEFAULT_ERROR_ALERT_MESSAGE;
          }

          setIsSignOffLoading(false);

          dispatch(setAlertDialogProps(alertDialogProps));
          console.log(error, 'error');
        })
        .finally(()=>{
          //setIsSignOffLoading(false); //moved this up into the .then and .catch because it wasnt working correctly here on flex hose hybrid sign scenario
        })
  }

  //PMO-798 - FLEXHOSE
  function executeFlexHoseDXCSign(newRouting: string) {

    const flexHoseOQEFields = getFlexHoseDXCOQElist();

    dispatch(
      postErsSignatureSignOff({ forceRefresh: true, cancelTokenSource: cancelTokenSource }, xref || '', {
          ...signatureFlexHoseForm,
          signoffOption: signatureType,
          oqeFieldList: {oqeField: flexHoseOQEFields}
        })
    )
        .then(async (data) => {
          const status = convertRoutingNameToDesktop(newRouting, processType);
          if (!(ersInfo.cpjStatus === status && ersInfo.nextJob === status)) {
            await dispatch(
                postCpjRouting(
                    { forceRefresh: true, cancelTokenSource: null },
                    {
                      xref: xref,
                      seq: ersDetails.sequence,
                      cpj_status: "",
                      // next_job: "NOWLDINSP",
                      next_job: newRouting === "COMPLETE" ? "COMPLM" : status,
                    },
                    processType
                )
            );
          }

          await dispatchReloadServices(newRouting)

          handleClose();
          handleCloseAlertDialog();
          setIsSignOffLoading(false);
          const alertProps: AlertProps = {
            severity: 'success',
          };
          dispatch(openAlertSnackbar('Signature submitted!', alertProps));
        })
        .catch((error) => {
          setIsSignOffLoading(false);
          const message = error?.message;
          alertDialogProps.title = DEFAULT_ERROR_ALERT_TITLE;
          alertDialogProps.message = message ? message : DEFAULT_ERROR_ALERT_MESSAGE;
          dispatch(setAlertDialogProps(alertDialogProps));
          console.log(error, 'error');
        });
  }

  //we started calling the list of dispatches to refresh the xref in multiple places, so consolidating to one function to clean up
  async function dispatchReloadServices(newRouting: string) {
    dispatch(gatherAllProcessData({ forceRefresh: true, cancelTokenSource: null }, xref, ersDetails.sequence, processType)).catch(Error)
    dispatch(getERSDetails({ forceRefresh: true, cancelTokenSource: null }, xref)).catch(Error);
    dispatch(getERSInfo({ forceRefresh: true, cancelTokenSource: null }, xref, ersDetails.sequence)).catch(Error);
    dispatch(getPendingSignatures({ forceRefresh: true, cancelTokenSource: null }, xref, ersDetails.sequence)).catch(Error);
    dispatch(getAllCPJSignatures({ forceRefresh: true, cancelTokenSource: null }, xref, ersDetails.sequence))


    // if we have added an attachment oqe, dispatch attachment service
    if(signatureNonStructuralForm.some((oqe)=> oqe.displayType === "ATTACHMENT" && oqe.value && Object.keys(oqe.value).length>0)){
      dispatch(getAttachments({ forceRefresh: true, cancelTokenSource: null }, xref, processType)).catch(Error)
    }

    if(currentRouting === POLY_PRE){
      dispatch(getStopLightStatus({ forceRefresh: true, cancelTokenSource: null }, xref, ersDetails.sequence)).catch(Error);
    }

    if(allLEADTypes(processType) || poly(processType)){
      dispatch(getThicknessSummary({ forceRefresh: true, cancelTokenSource: null }, xref, ersDetails.sequence)).catch(Error);
    }

    if(newRouting === PIP_TRADE_RTI_P1 || newRouting === CAULK_JS_RTI_C4 || newRouting === BURN_JS_RTI_B4){
      await dispatch(getValidateMultipleSigns({ forceRefresh: true, cancelTokenSource: null }, xref, ersDetails.sequence, processType, newRouting, userInfo?.badge || ""))
    }


    if (isLayeredRouting(newRouting)) {
      dispatch(getCurrentLayer({ forceRefresh: true, cancelTokenSource: null }, xref, ersDetails.sequence, processType, newRouting)).catch(Error)
    }
    dispatch(getAllCPJSignatures({ forceRefresh: true, cancelTokenSource: null }, xref.toUpperCase())).catch(Error);
  }

  //PMO-798 - For Regular or Partial Signs we want to send the empty list, since OQE data will be stored in Mobile DB.  However for Standard Kick a Kick Code is requierd.
  //Get the proper Kick Code from user selection and prepare it for Kick service call.
  function getFlexHoseDXCOQElist() {

    // console.log(signatureNonStructuralForm);

    if (signatureType === "Kick") {
      return signatureFlexHoseForm.oqeFieldList.oqeField.map(oqe => oqe?.labelName?.startsWith("Kick Code") ? { ...oqe, value: getProperKickCode(oqe.labelName) } as OqeField : { ...oqe, secondaryValue: undefined });
    }

    return signatureFlexHoseForm.oqeFieldList.oqeField;
  }

  function getProperKickCode(labelName: string) {
    let kickReason1 = signatureNonStructuralForm.filter((oqe: any) => oqe?.oqe === "KICKREASON1")
    let kickReason2 = signatureNonStructuralForm.filter((oqe: any) => oqe?.oqe === "KICKREASON2")
    let kickReason3 = signatureNonStructuralForm.filter((oqe: any) => oqe?.oqe === "KICKREASON3")
    switch (labelName) {
      case "Kick Code 1":
        return kickReason1[0]?.value?.substring(0, 2)
      case "Kick Code 2":
        return kickReason2[0]?.value?.substring(0, 2)
      case "Kick Code 3":
        return kickReason3[0]?.value?.substring(0, 2)
      default:
        return "00";
    }
  }

  function handleSignStructuralRouting() {
    if (signatureStructuralForm) {
      if (isStructuralPayloadValid()) {
        promptForSignatureConfirmation();
      }
    }
  }

  function handleExecuteSign() {
    setErrors({});
    setWarnings({});
    if (PROCESS_TYPES.OTHER === processType) {
      handleSignStructuralRouting();
    } else {
      handleSignNonStructuralRouting();
    }
  }

  function getCollectionLayer(oqe: RoutingTypeOqe, oqes: RoutingTypeOqe[], collectionTitleTracker: {[key: string]: string}) {
    const childsHasParent = getChildsParent(oqe.additionalRequirements);
    if (childsHasParent.length === 0) return null;
    const parentOqe = oqes.find((item) => item.oqe === childsHasParent);
    if (parentOqe) {
      const members = getCollectionMembers(parentOqe.additionalRequirements);
      const collectionType = getCollectionType(parentOqe.additionalRequirements);
      const collectionCount = oqe?.oqe?.substring(oqe?.oqe?.lastIndexOf("_") + 1, oqe?.oqe?.length);

      // if we have not yet set a title for this collection, then return one
      if (!collectionTitleTracker[collectionCount]) {
        let title = '';
        let isLayer = collectionType.length === 0;

        if (isLayer) {
          title = 'Layer ' + oqe.oqe.slice(-1);
        }
        else if(collectionType === "JOINTS"){
          title = oqe.relatedJointTitle || ""
        }
        else {
          title = `${collectionType} ` + oqe.oqe.slice(-1);
        }
        collectionTitleTracker[collectionCount] = oqe.oqe
        return (
            <Divider sx={!isLayer ? { marginBottom: '1rem' } : undefined}>
              <Chip label={title} size='small' />
            </Divider>
        );

        // <Typography component={'div'} sx={{marginBottom:'1rem', marginTop:'1rem'}} variant='subtitle2'>{title}</Typography>;
      }
    }
    return null;
  }

  async function validateServiceErrorsForNonStructural() {
    setIsValidating(true);

    const errorsAndWarnings = {errors: false, warnings: false, superUserStop: false};

    const signValidationProps: SignDrawerValidationProps = {
      userInfo,
      ersDetails,
      ersInfo,
      currentRouting,
      signatureType,
      setErrors,
      setWarnings,
      requiredValidations,
      signatureNonStructuralForm,
      dispatch,
      overrides,
      isSuper,
      errorsAndWarnings,
      signatures
    }



    if(signatureType === "Kick") return errorsAndWarnings

    if(cpjP1NN(processType)){
      await validateP1Services(signValidationProps);
    }

    if(cpjP2(processType)){
      await validateP2Services(signValidationProps)
    }

    if(poly(processType)){
      await validatePolyServices(signValidationProps)
    }

    if(allLEADTypes(processType)){
      await validateLeadServices(signValidationProps)
    }

    return errorsAndWarnings;
  }

  function closeWarningsAndPromptForConfirmation() {
    handleCloseAlertDialog();
    promptForSignatureConfirmation();
  }

  function promptForSignatureConfirmation() {
    setConfirmationOpen(true);
  }

  function checkForMissingFillers(oqe: RoutingTypeOqe) {
    let isFillersMissing = false

    const value = oqe?.value as MapCollection

    Object.values(value).forEach((oqeFillerSet)=> {
      const counter = oqeFillerSet.Counter
      const fillerMic = oqeFillerSet.FillerMic
      const fillerMatType = oqeFillerSet.FillerMatType
      const fillerMatSize = oqeFillerSet.FillerMatSize

      if(!fillerMic){
        setErrors((prev) => ({ ...prev, [getFillersName(counter.toString())]: `Mic Number is required` }));
        isFillersMissing = true
      }
      if(!fillerMatType){
        setErrors((prev) => ({ ...prev, [getFillersName(counter.toString(), "Type")]: `Material Type is required` }));
        isFillersMissing = true
      }
      if(!fillerMatSize){
        setErrors((prev) => ({ ...prev, [getFillersName(counter.toString(), "Size")]: `Material Size is required` }));
        isFillersMissing = true
      }


    })


    return isFillersMissing
  }

  function validateErrorsForNonStructural() {
    // TODO make sure to handle permissions on signature drawer (user should not be able to open the drawer if he does not have permissions to do so)

    const errorsAndWarnings: ErrorsAndWarnings = {errors: false, warnings: false, superUserStop: false};

    setIsValidating(true);
    signatureNonStructuralForm.forEach((oqe) => {
      if (
          !verifyValidOQE(
              signatureType,
              oqe,
              currentRouting,
              signatures,
              rtKickCorrectedOqeValues,
              ersInfo,
              currentLayerData,
              currentWeldCountValue,
              isJointButtWeld,
              processType,
              polyFirstLayer,
              leadInstallRequirements,
              disableCollections,
              relatedXrefs,
              userInfo?.badge,
              isSuper,
              multipleSignersData
          )
      )
        return;

      if (signatureType !== 'Kick' && oqe.oqe.startsWith(KICK_IDENTIFIER)) {
        return;
      }
      if (signatureType === 'Kick' && !oqe.oqe.startsWith(KICK_IDENTIFIER) && currentRouting !== P1_RT_VIEWER) {
        return;
      }

      if (!isOQERequiredBasedOnParent(oqe, signatureNonStructuralForm) || isOQEDisabled(disableOqeChecks(oqe))) return;

      if(signatureType === 'Sign' && checkForErrorAllowNo(oqe)){
        if(checkForSuperUserOverride(oqe) && isSuper){
          errorsAndWarnings.warnings = true;
          setWarnings((prev) => ({ ...prev, [oqe.oqe]: `The answer to "${oqe.oqeDisplayname}" has to be "Yes" in order to submit this signature.` }));
        }
        else{
          errorsAndWarnings.errors = true;
          errorsAndWarnings.superUserStop = true;
          setErrors((prev) => ({ ...prev, [oqe.oqe]: 'The answer to this question has to be "Yes" in order to submit this signature.' }));
        }
      }

      if(oqe.oqe === "FILLERS_COLLECTION"){
        if(checkForMissingFillers(oqe)){
          errorsAndWarnings.errors = true;
          errorsAndWarnings.superUserStop = true;
        }
      }

      if (isOqeRequired(oqe, ersInfo, smc1, smc2) && !oqe.value) {
        errorsAndWarnings.superUserStop = true;
        errorsAndWarnings.errors = true;
        setErrors((prev) => ({ ...prev, [oqe.oqe]: 'This field is required' }));
      }

      if (cpjP2(processType)) {
        validateP2(ersDetails, ersInfo, signatures, currentRouting, signatureType, oqe, setErrors, setWarnings, isSuper, requiredValidations.data, signatureNonStructuralForm, errorsAndWarnings, userInfo, currentLayerData)
      } else if (cpjP1NN(processType)) {
        validateP1(ersDetails, ersInfo, currentRouting, signatureType, oqe, setErrors, setWarnings, isSuper, overrides, userInfo, errorsAndWarnings, signatureNonStructuralForm, currentLayerData, signatures)
      } else if (poly(processType)) {
        validatePOLY(ersDetails, signatures, currentRouting, signatureType, oqe, setErrors, setWarnings, isSuper, polyBayReqData, errorsAndWarnings, thicknessSummaryData, signatureNonStructuralForm)
      } else if (allLEADTypes(processType)) {
        validateLEAD(ersDetails, currentRouting, signatureType, oqe, setErrors, errorsAndWarnings, processType, relatedXrefs || [], leadInstallRequirements, setWarnings, isSuper)
      }

      if (currentRouting === 'RT VIEWER') {
        if (signatureType === 'Sign' && oqe.oqe.startsWith('FINAL_DISPOSITION') && oqe.value !== 'A') {
          errorsAndWarnings.errors = true;
          errorsAndWarnings.superUserStop = true;
          setErrors((prev) => ({ ...prev, [oqe.oqe]: `If not 'A', a Kick sign is required` }));
        }
        if (signatureType === 'Kick' && oqe.oqe.startsWith('FINAL_DISPOSITION') && oqe.value === 'A') {
          errorsAndWarnings.errors = true;
          errorsAndWarnings.superUserStop = true;
          setErrors((prev) => ({ ...prev, [oqe.oqe]: 'A Sat sign must be done if Final Disposition is A.' }));
        }
        if (signatureType === 'Kick' && oqe.oqe.startsWith('FINAL_DISPOSITION') && oqe.value !== 'A') {
          const defect1OqeVal = signatureNonStructuralForm.find((oqe) => oqe.oqe === 'DEFECT_CODE_1')?.value;
          if (!defect1OqeVal) {
            errorsAndWarnings.errors = true;
            errorsAndWarnings.superUserStop = true;
            setErrors((prev) => ({ ...prev, ['DEFECT_CODE_1']: `Final Disposition ${oqe.value} requires a Defect Code 1 entry.` }));
          }
        }
        if (oqe.oqe.startsWith('SHOT_QUAL_SAT') && (oqe.value === 'NO' || !oqe.value) && signatureType === 'Sign') {
          errorsAndWarnings.errors = true;
          errorsAndWarnings.superUserStop = true;
          setErrors((prev) => ({ ...prev, [oqe.oqe]: 'A Kick sign must be done if RT Shot Quality is not SAT.' }));
        }
        if (oqe.oqe === 'RT_DEGREE') {
          const rtDegree = ersInfo.rtdeg ? parseInt(ersInfo.rtdeg) : 0;
          if (rtDegree > parseInt(oqe?.value)) {
            errorsAndWarnings.errors = true
            errorsAndWarnings.superUserStop = true;
            setErrors((prev) => ({ ...prev, [oqe.oqe]: `Value must be greater than or equal to ${rtDegree}` }));
          }
        }
      }

      if (oqe.additionalRequirements) {
        const json = JSON.parse(oqe.additionalRequirements);
        const {allowZero} = json;
        const numericValue = parseInt(oqe.value);
        if (typeof oqe.value === "string" && oqe.displayType === "NUMBER" && (oqe.value.indexOf(" ") > 0 || (oqe.value.indexOf(" ") === -1 && oqe.value.includes("/")))) {
          if (oqe.value.includes("/")) {
            const fraction = oqe.value.split(" ")[1] ?? oqe.value;
            const [numerator, denominator] = fraction.split("/");
            if (numerator.length < 1 || denominator.length < 1) {
              errorsAndWarnings.errors = true;
              errorsAndWarnings.superUserStop = true;
              setErrors((prev) => ({...prev, [oqe.oqe]: `${oqe.oqeDisplayname} invalid fraction`}));
            }
          } else {
            errorsAndWarnings.errors = true;
            errorsAndWarnings.superUserStop = true;
            setErrors((prev) => ({...prev, [oqe.oqe]: `${oqe.oqeDisplayname} invalid fraction`}));
          }
        }
        if (!isNaN(numericValue)) {
          if (allowZero == false && numericValue === 0) {
            if(isSuper){
              errorsAndWarnings.warnings = true;
              setWarnings((prev) => ({...prev, [oqe.oqe]: `${oqe.oqeDisplayname} value must be greater than zero.`}));
            }
            else{
              errorsAndWarnings.errors = true;
              setErrors((prev) => ({...prev, [oqe.oqe]: "Value must be greater than zero."}));
            }

          }
        }
      }
    });

    let doesIncludeRStation = false;
    signatureNonStructuralFormCollections.forEach((oqe) => {
      if (
          !verifyValidOQE(
              signatureType,
              oqe,
              currentRouting,
              signatures,
              rtKickCorrectedOqeValues,
              ersInfo,
              currentLayerData,
              currentWeldCountValue,
              isJointButtWeld,
              processType,
              polyFirstLayer,
              leadInstallRequirements,
              disableCollections,
              relatedXrefs
          )
      )
        return;

      if(signatureType === 'Sign' && checkForErrorAllowNo(oqe)){
        if(checkForSuperUserOverride(oqe) && isSuper){
          errorsAndWarnings.warnings = true;
          setWarnings((prev) => ({ ...prev, [oqe.oqe]: `The answer to "${oqe.oqeDisplayname} ${oqe?.oqe?.at(-1)}" has to be "Yes" in order to submit this signature.` }));
        }
        else{
          errorsAndWarnings.errors = true;
          errorsAndWarnings.superUserStop = true;
          setErrors((prev) => ({ ...prev, [oqe.oqe]: 'The answer to this question has to be "Yes" in order to submit this signature.' }));
        }
      }

      if (currentRouting === P1_RT_VIEWER) {
        if (signatureType === 'Kick') {
          if (oqe.oqe.startsWith('STATION_DISP') && oqe.value == 'R') {
            doesIncludeRStation = true;
          }
        }
        if (signatureType === 'Sign') {
          if (oqe.oqe.startsWith('STATION_DISP') && oqe.value === 'R') {
            errorsAndWarnings.errors = true
            errorsAndWarnings.superUserStop = true;
            setErrors((prev) => ({ ...prev, [oqe.oqe]: 'This station must be approved.' }));
          }
        }
      }
      if(signatureType === 'Sign' && currentRouting === FINAL_DMG_VT_INSP_L6){
        validatePercentUnbound(oqe, setErrors, errorsAndWarnings, setWarnings, isSuper)
        validateGapOqes(oqe, signatureNonStructuralFormCollections, setErrors, errorsAndWarnings, setWarnings, isSuper)
      }
    });

    if(isJointButtWeld){
      validateInsertTypesAndSizes(signatureNonStructuralForm, ersDetails, setErrors, errorsAndWarnings, setWarnings, isSuper, currentRouting, consInsData)
    }

    if(currentRouting === P1_ROOT_KICK_CORRECTED || currentRouting === P2_ROOT_UNSAT_CORRECTED){ //P1 and P2
      correctedOqeChecks(signatureNonStructuralForm, setErrors, errorsAndWarnings, setWarnings, isSuper)
    }

    alertDialogProps.onClose = handleDialogClose

    if (currentRouting === P1_RT_VIEWER && !doesIncludeRStation && signatureType === 'Kick') {
      errorsAndWarnings.errors = true
      errorsAndWarnings.superUserStop = true;
      alertDialogProps.title = 'Error';
      alertDialogProps.message = 'At least one Station must be Rejected.';
      alertDialogProps.action = 'Close';
      alertDialogProps.variant = 'error';
      dispatch(setAlertDialogProps(alertDialogProps));
    }

    // Poly check for total thickness
    if(currentRouting === NQCI || currentRouting === NQCE){
      const errorMessages = validateTotalThickness(thicknessSummaryData, polyBayReqData, setWarnings, errorsAndWarnings, isSuper)

      if(currentRouting === NQCE){
        if(checkForFinalSignoffError(processType, currentRouting, signatureType, ersDetails?.routings || [])){
          errorMessages.push(`To complete POLY signoff on ${currentRouting} exactly one ERS routing (${POLY_FINAL_ERS_ROUTING}) must exist in Desktop.`)
          errorsAndWarnings.superUserStop = true
        }
      }
      // if not a super user and there is an error, the above function will return true
      if(errorMessages.length>0){
        errorsAndWarnings.errors = true
        errorsAndWarnings.skipSnackBar = true
        alertDialogProps.title = WARNINGS_TITLE;
        alertDialogProps.message = <div>
          <div>{ERROR_MESSAGE}</div>
          <ul style={{marginTop: '1rem', gap:'.5rem'}}>
            {Object.values(errorMessages).map((error) => <li key={error}>{error}</li>)}
          </ul>
        </div>
        alertDialogProps.action = 'Close';
        alertDialogProps.variant = 'error';
        dispatch(setAlertDialogProps(alertDialogProps));
      }
    }

    //Lead check for total thickness
    if(currentRouting === SHEET_FAB_VT_INSP_F1 || currentRouting === SHT_LAND_VT_INSP_L3){
      const errorMessages = validateTotalThicknessLeadLayers(signatureNonStructuralFormCollections, signatureNonStructuralForm, processType, relatedXrefs || [], leadInstallRequirements, setWarnings, isSuper, errorsAndWarnings, numberOfLayers)
      // if not a super user and there is an error, the above function will return true
      if(errorMessages.length>0){
        errorsAndWarnings.errors = true
        errorsAndWarnings.skipSnackBar = true
        alertDialogProps.title = WARNINGS_TITLE;
        alertDialogProps.message = <div>
          <div>{ERROR_MESSAGE}</div>
          <ul style={{marginTop: '1rem', gap:'.5rem'}}>
            {Object.values(errorMessages).map((error) => <li key={error}>{error}</li>)}
          </ul>
        </div>
        alertDialogProps.action = 'Close';
        alertDialogProps.variant = 'error';
        dispatch(setAlertDialogProps(alertDialogProps));
      }
    }

    //if (isSuper && !superUserStop) return true;
    return errorsAndWarnings;
  }

  function handleDialogClose() {
    const alertDialogProps: AlertDialogProps = {
      open: false,
      onClose: () => {
      }
    };
    setIsValidating(false)
    dispatch(setAlertDialogProps(alertDialogProps));
  }

  async function executePolyLeadFinalSignOff() {

    const payload: PostSignOffParameters = {
      comment: processType === PROCESS_TYPES.POLY ? 'Mobile POLY Final Signoff' : 'Mobile LEAD Final Signoff',
      signoffOption: "Sign"
    }
    const options = {cancelTokenSource:null , forceRefresh: true}

    if(processType === PROCESS_TYPES.POLY){
      try{
        await dispatch(postPolySignOff(options, xref, payload))
        return Promise.resolve();
      }
      catch(error){
        return Promise.reject();
      }
    }
    else{
      try{
        await dispatch(postLeadSignOff(options, xref, payload))
        return Promise.resolve();
      }
      catch(error){
        return Promise.reject();
      }
    }
  }

  async function executeCPJFinalSignOff(newRouting?: string) {
    const cpjFinalSignoff = new CPJFinalSignoff(
        xref,
        getUpdatedSequence(ersDetails.sequence),
        'Sign',
        processType === PROCESS_TYPES.P1 ? 'Mobile P1 Records Review Signoff' : 'Mobile P2 Final Layer VT Signoff',
        isJointButtWeld,
        currentRouting,
        processType
    );

    try {
      const signatures = (await dispatch(getAllCPJSignatures({ forceRefresh: true, cancelTokenSource: null }, xref.toUpperCase(), ersDetails.sequence))) as SignatureWithOQESAndFiller[];
      if (signatures) {
        const payload = cpjFinalSignoff.getCpjPayload(signatures);

        await dispatch(postCpjSignOff({ forceRefresh: true, cancelTokenSource: null }, xref, payload));
        if ((newRouting === P1_FILE_RT_FILM_PACKS && currentRouting === P1_RECORDS_REVIEW)) {
          const nextJob = convertRoutingNameToDesktop(newRouting, processType)
          await dispatch(
              postCpjRouting(
                  { forceRefresh: true, cancelTokenSource: null },
                  {
                    xref: xref,
                    seq: ersDetails.sequence,
                    cpj_status: 'SOLD',
                    next_job: nextJob,
                  },
                  processType
              )
          );
        } else {
          await dispatch(
              postCpjRouting(
                  { forceRefresh: true, cancelTokenSource: null },
                  {
                    xref: xref,
                    seq: ersDetails.sequence,
                    cpj_status: 'SOLD',
                    next_job: 'COMPLM',
                  },
                  processType
              )
          );
        }
      }
      return Promise.resolve();
    } catch (error) {
      return Promise.reject();
    }
  }


  async function handleSignNonStructuralRouting() {
    const alertProps: AlertProps = {
      severity: "error"
    };

    const {warnings: warningsBoolean, errors, superUserStop, skipSnackBar} = validateErrorsForNonStructural()

    const {warnings: warningsServices, errors: errorsServices, superUserStop: superUserStopServices} = await validateServiceErrorsForNonStructural()

    setIsValidating(false); // done validating

    // if you are a super user but there are super user stop errors, you cannot sign
    // OR if you are NOT a super user and there are any errors, you cannot sign
    if ((isSuper && (superUserStopServices || superUserStop)) || (!isSuper && (errorsServices || errors))) {
      if(!skipSnackBar){
        dispatch(openAlertSnackbar("Not submitted! Please check for errors.", alertProps));
      }

      return
    }

    if(warningsServices || warningsBoolean){
      const warningDialogProps: AlertDialogProps = {
        title: WARNINGS_TITLE,
        message:<div>
          <div>{WARNINGS_MESSAGE}</div>
          <ul style={{marginTop: '1rem', gap:'.5rem'}}>
            {Object.values(warningsRef.current).map((warning) => <li key={warning}>{warning}</li>)}
          </ul>
        </div> ,
        open: true,
        onClose: handleWarningCancelClick,
        action: 'Cancel',
        secondaryAction: 'Continue',
        onAction: handleWarningCancelClick,
        onSecondaryAction: closeWarningsAndPromptForConfirmation,
        variant: 'warning',
      };
      dispatch(setAlertDialogProps(warningDialogProps));
    } else {
      promptForSignatureConfirmation()
    }
  }

  function handleCloseConfirmationDialog() {
    setIsValidating(false);
    setConfirmationOpen(false);
  }

  function handleSubmit() {
    setConfirmationOpen(false);
    if (processType === PROCESS_TYPES.OTHER) {
      executeStructuralSign();
    } else if(isFlexHose(processType)){
      executeFlexHoseCPJSignService();  //PMO-798 - FLEXHOSE
    }
    else {
      executeCPJSignService();
    }
  }

  function executeCPJSignService(){
    const correctiveSign = routingPendingSign?.length > 0 ? true : false;

    const visibleSignatureNonStructuralForm = signatureNonStructuralForm.filter((sig) => {
      return verifyValidOQE(
          signatureType,
          sig,
          currentRouting,
          signatures,
          rtKickCorrectedOqeValues,
          ersInfo,
          currentLayerData,
          currentWeldCountValue,
          isJointButtWeld,
          processType,
          polyFirstLayer,
          leadInstallRequirements,
          disableCollections,
          relatedXrefs,
          userInfo?.badge,
          isSuper,
          multipleSignersData
      );
    });

    const visibleSignatureNonStructuralFormCollections = signatureNonStructuralFormCollections.filter((sig) => {
      return verifyValidOQE(
          signatureType,
          sig,
          currentRouting,
          signatures,
          rtKickCorrectedOqeValues,
          ersInfo,
          currentLayerData,
          currentWeldCountValue,
          isJointButtWeld,
          processType,
          polyFirstLayer,
          leadInstallRequirements,
          disableCollections,
          relatedXrefs
      );
    });
    const payload = generateNonStructuralOQEsPayload(
        visibleSignatureNonStructuralForm,
        visibleSignatureNonStructuralFormCollections,
        nonStructuralComment,
        ersDetails,
        ersInfo,
        userInfo,
        signatureType,
        correctiveSign,
        overallData.overallData,
        numberOfLayers,
        processType,
        currentRouting,
        polyFirstLayer,
        stopLightStatus,
        currentLayerData,
        pendingSignatures,
        allSignatures,
        thicknessSummaryData,
        leadInstallRequirements,
        level4Related,
        multipleSignersData,
        ersDetails?.weldProcs,
        comments
    );
    if (typeof payload === 'string') {
      alertDialogProps.title = ERROR_TITLE;
      alertDialogProps.message = payload;
      alertDialogProps.action = 'Close';
      alertDialogProps.variant = 'error';
      dispatch(setAlertDialogProps(alertDialogProps));
      return;
    }
    setIsSignOffLoading(true);

    dispatch(postExecuteSign({ cancelTokenSource: null, forceRefresh: true }, payload))
        .then(async (data) => {
          const newRouting = data;
          const status = convertRoutingNameToDesktop(newRouting, processType);
          let isPostCpjRoutingExecuted = false;

          if (signatureType === 'Sign') {
            if (processType === PROCESS_TYPES.P2) {
              if (newRouting === FINAL_CPJ_ROUTING) {
                await executeCPJFinalSignOff(newRouting);
                isPostCpjRoutingExecuted = true;
              }
            }

            if (processType === PROCESS_TYPES.P1) {
              if (currentRouting === P1_RECORDS_REVIEW || currentRouting === P1_FILE_RT_FILM_PACKS) {
                await executeCPJFinalSignOff(newRouting);
                isPostCpjRoutingExecuted = true;
              }
            }
            if (processType === PROCESS_TYPES.POLY) {
              if (currentRouting === NQCE || newRouting === FINAL_CPJ_ROUTING) {
                await executePolyLeadFinalSignOff();
                isPostCpjRoutingExecuted = true;
              }
            }
            if(allLEADTypes(processType)){
              if (newRouting === FINAL_CPJ_ROUTING) {
                await executePolyLeadFinalSignOff();
                isPostCpjRoutingExecuted = true;
              }
            }

          }

          if (!isPostCpjRoutingExecuted && (signatureType === 'Sign' || signatureType === 'Kick')) {
            if (!(signatureType === 'Kick' && currentRouting === P1_FILE_RT_FILM_PACKS)) {
              if (!(ersInfo.cpjStatus === status && ersInfo.nextJob === status)) {
                await dispatch(
                    postCpjRouting(
                        { forceRefresh: true, cancelTokenSource: null },
                        {
                          xref: xref,
                          seq: ersDetails.sequence,
                          cpj_status: status,
                          next_job: status,
                        },
                        processType
                    )
                );
              }
            }
          }

          await dispatchReloadServices(newRouting)

          handleClose();
          handleCloseAlertDialog();
          const alertProps: AlertProps = {
            severity: 'success',
          };
          dispatch(openAlertSnackbar('Signature submitted!', alertProps));
        })
        .catch((error) => {
          const errorMessage = error?.response?.data?.message;
          // if 403 or 409 display message from server
          if (error?.response?.status === 403 || error?.response?.status === 409) {

            const logEntry: Log = {
              xrefId: xref,
              xrefSeq: ersDetails?.sequence,
              processType: processType,
              username: userInfo?.givenname,
              badge: userInfo?.badge,
              comments: `Attempted Sign on: ${currentRouting}`,
              errorCode: ``
            }

            processErrorByCodeAndLog(dispatch, alertDialogProps, allErrorCodes, "MCPJP2003", logEntry)
          }
          else{
            alertDialogProps.title = DEFAULT_ERROR_ALERT_TITLE;
            alertDialogProps.message = DEFAULT_ERROR_ALERT_MESSAGE;
          }

          dispatch(setAlertDialogProps(alertDialogProps));
          console.log(error, 'error');
        })
        .finally(()=>{
          setIsSignOffLoading(false);
        })
  }

  React.useEffect(() => {
    if (processType === PROCESS_TYPES.OTHER) {
      if(signatureStructuralForm?.oqeFieldList?.oqeField?.length>0) return
      dispatch(getMyInfoOqe({ cancelTokenSource: cancelTokenSource, forceRefresh: true }, xref || ''))
          .then((data) => {
            const isCorrectionFactor = (data.oqeField as OqeField[])?.find((oqe) => oqe.correctionFactor === 'T' && !!oqe.value);

            if (!!isCorrectionFactor) {
              setSelectCfOpen(true);
            }

            const roundedOqes = (data.oqeField as OqeField[])?.map((oqe) => {
              return { ...oqe, value: checkOnLengthAndRounding(oqe) };
            });

            setSignatureStructuralForm({
              comment: '',
              signoffOption: 'Sign',
              oqeFieldList: {
                oqeField: roundedOqes || [],
              },
            });
          })
          .catch((error) => {
            console.log(error);
          });
    } else if(isFlexHose(processType)) {
      if(signatureFlexHoseForm?.oqeFieldList?.oqeField?.length>0) return
      dispatch(getMyInfoOqe({ cancelTokenSource: cancelTokenSource, forceRefresh: true }, xref || ''))
          .then((data) => {
            const isCorrectionFactor = (data.oqeField as OqeField[])?.find((oqe) => oqe.correctionFactor === 'T' && !!oqe.value);

            if (!!isCorrectionFactor) {
              setSelectCfOpen(true);
            }

            const roundedOqes = (data.oqeField as OqeField[])?.map((oqe) => {
              return { ...oqe, value: checkOnLengthAndRounding(oqe) };
            });

            setSignatureFlexHoseForm({
              comment: '',
              signoffOption: 'Sign',
              oqeFieldList: {
                oqeField: roundedOqes || [],
              },
            });
          })
          .catch((error) => {
            console.log(error);
          });

        if (signatureNonStructuralForm.length === 0) {
          dispatch(getOqe({ cancelTokenSource: cancelTokenSource, forceRefresh: true }, currentRouting || '', processType))
              .then((data) => {
                const copy = [...data] as RoutingTypeOqe[];
                const oqes = copy.filter((oqe) => {
                  const childsHasParent = getChildsParent(oqe.additionalRequirements);
                  if (childsHasParent.length > 0) return false;
                  return !(oqe.displayType === NON_STRUCTURAL_OQE_TYPES.COLLECTION && oqe.oqe !== OQE_COLLECTIONS.FILLERS_COLLECTION);
                });

                const collectionOqes = createCollectionOqes(copy)

                getOQEsWithAdditionalReqs([...collectionOqes, ...oqes], parentOQEsWithJSON, parentOQEsValues, setParentOQEsValues, defaultValues, setDefaultValues);

                setSignatureNonStructuralForm(oqes);

              })
              .catch((error) => {
                console.log(error);
              });
        }
  } else {
    if (overallDataResponse?.data) {
      if (signatureNonStructuralForm.length === 0) {
        dispatch(getOqe({ cancelTokenSource: cancelTokenSource, forceRefresh: true }, currentRouting || '', processType))
            .then((data) => {
              const copy = [...data] as RoutingTypeOqe[];
              const oqes = copy.filter((oqe) => {
                const childsHasParent = getChildsParent(oqe.additionalRequirements);
                if (childsHasParent.length > 0) return false;
                return !(oqe.displayType === NON_STRUCTURAL_OQE_TYPES.COLLECTION && oqe.oqe !== OQE_COLLECTIONS.FILLERS_COLLECTION);
              });

                const collectionOqes = createCollectionOqes(copy)

                getOQEsWithAdditionalReqs([...collectionOqes, ...oqes], parentOQEsWithJSON, parentOQEsValues, setParentOQEsValues, defaultValues, setDefaultValues);

                setSignatureNonStructuralForm(oqes);

              })
              .catch((error) => {
                console.log(error);
              });
        }
      }
    }

    return () => {
      cancelTokenSource.cancel();
    };
  }, [processType, overallDataResponse, open, numberOfLayers, relatedXrefs]);

  function createCollectionOqes (data: RoutingTypeOqe[]) {

    const collectionParents = data.filter((oqe: RoutingTypeOqe) => oqe.displayType === NON_STRUCTURAL_OQE_TYPES.COLLECTION && oqe.oqe !== OQE_COLLECTIONS.FILLERS_COLLECTION);
    let allChildrenLayers: RoutingTypeOqe[] = [];
    let collectionChildren: RoutingTypeOqe[] = [];
    if (numberOfLayers !== 0 || level4Related?.length > 0) {
      collectionParents.forEach((parentOqe: RoutingTypeOqe) => {
        const oqeCollectionMembers = getCollectionMembers(parentOqe.additionalRequirements);
        const oqeCollectionType = getCollectionType(parentOqe.additionalRequirements);
        const childrenOqes = oqeCollectionMembers.map((oqeName) => data.find((oqeObj: RoutingTypeOqe) => oqeObj.oqe === oqeName)).filter(Boolean) as RoutingTypeOqe[];

        if(numberOfLayers > 0) {
          for (let i = 0; i < numberOfLayers; i++) {
            const mappedOqes = childrenOqes.map((oqeObj) => {
              return {
                ...oqeObj,
                oqe: oqeObj.oqe + `_${i + 1}`,
                value: oqeObj.oqe.includes('STATION_NAME') ? routingPendingSign?.length > 0 ? getOQEPendingPreviousValues(oqeObj.oqe, routingPendingSign) : `STATION ${i + 1}` : undefined,
              };
            });

            allChildrenLayers = [...allChildrenLayers, ...mappedOqes];
          }
        }
        else if(level4Related?.length > 0){

          for (let i = 0; i < level4Related?.length; i++) {
            !parentOqe.relatedJointTitle && (parentOqe.relatedJointTitle = level4Related[i]?.joint)
            const mappedOqes = childrenOqes.map((oqeObj) => {
              return {
                ...oqeObj,
                oqe: oqeObj.oqe + `_${i + 1}`,
                value: routingPendingSign?.length > 0 ? getOQEPendingPreviousValues(oqeObj.oqe, routingPendingSign) : undefined,
                relatedJointTitle: level4Related[i]?.joint
              };
            });

            allChildrenLayers = [...allChildrenLayers, ...mappedOqes];
          }
        }
        collectionChildren = childrenOqes;
      });

      setSignatureNonStructuralFormCollections([...allChildrenLayers, ...collectionParents]);
    }


    return [...allChildrenLayers, ...collectionParents]
  }

  function handleOnCfClose(reason: string) {
    if (reason === 'backdropClick') return;
    setSelectCfOpen(false);
  }

  function generateCommentHelperText() {
    let defaultText = `${nonStructuralComment?.length || 0}/44`;
    return defaultText;
  }

  function onCfSelectClick() {
    setSignatureStructuralForm((prev: PostOtherSignOffParameters) => {
      const prevCopy = {
        ...prev,
        oqeFieldList: {
          oqeField: [...prev.oqeFieldList.oqeField].map((item) => {
            if (item.correctionFactor === 'T') {
              const roundValue = item.roundValue === 'T';
              return { ...item, value: roundValue ? Math.round(parseFloat(item.value) * correctionFactor).toString() : (parseFloat(item.value) * correctionFactor).toString() };
            }
            return item;
          }),
        },
      };

      return prevCopy;
    });
    setSelectCfOpen(false);
  }

  console.log(
      signatureNonStructuralForm,
      'signatureNconStructuralForms',
      signatureNonStructuralForm.map((item) => item.displayType)
  );

  function getConfirmationMessage() {
    if (processType === PROCESS_TYPES.OTHER) {
      return (
          <div>
            Your Signature on this ERS Record indicates that you are <b><UserFullNameAndBadge badge={userInfo.badge}/></b>
            &nbsp;and that you are authorized to sign for this routing.
          </div>
      )
    }

    return (
        <div>
          Signatures on this ERS Record are required to be accomplished in accordance with the following statement:
          <Typography component={'span'} variant={"body2"} color={"error"}>
            <br/>
            <i>
              The person designated to sign for an action verifies, based on personal observation or certified records, and
              certifies by their signature that the action has been performed in accordance with the specified requirements.
            </i>
          </Typography>
          <br/>
          Your Signature on this ERS Record indicates that you are <b><UserFullNameAndBadge badge={userInfo.badge}/></b>
          &nbsp;and that you have read, understood, and complied with this statement.
        </div>
    );
  }
  const commentHelperText = generateCommentHelperText();

  function getSignDrawerTitle(){
    let title = currentRouting

    //TODO1184 - may need to add int layer insp and int kick corrected to the check when we work on P1
    //PMO-1184 Drop 3 removing weld int or final layer count from the UI
    if(isLayeredRouting(currentRouting) && currentRouting !== WELDINT_OR_FINAL){
      title+= ` • Layer ${currentLayerData || ''}`
    }

    if(routingPendingSign?.length > 0){
      title+= ` - Corrective Sign`
    }

    return title
  }

  return (
      <Drawer
          elevation={rightDrawerPinned?.isPinned ? 0 : 16}
          hideBackdrop
          open={open}
          variant={getDrawerVariant(open, !!rightDrawerPinned?.isPinned, isMobile)}
          onClose={handleCloseDrawer}
          anchor={'right'}
          PaperProps={{
            sx: { height: '100%', overflowY: 'auto', width: '20rem'},
          }}
      >
        <AlertDialog
            open={confirmationOpen}
            onClose={handleCloseConfirmationDialog}
            variant={"warning"}
            title={"Submit Signature?"}
            message={getConfirmationMessage()}
            action={"Cancel"}
            secondaryAction={"Submit"}
            onAction={handleCloseConfirmationDialog}
            onSecondaryAction={handleSubmit}
        />
        <AppBar
            position={'sticky'}
            color={'inherit'}
            elevation={0}
            sx={(theme: Theme) => ({
              backdropFilter: 'blur(.375rem)',
              backgroundColor: alpha(theme.palette.background.paper, 0.8),
            })}
        >
          <Toolbar
              style={{
                padding: '0 .5rem 0 1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
              }}
          >
            <Typography
                variant={'h6'}
                display={'inline'}
                sx={{
                  flex: 1,
                }}
            >
              Sign Record
            </Typography>
            {!lgDown && (
                <Tooltip title={rightDrawerPinned?.isPinned ? 'Unpin' : 'Pin'}>
                  <IconButton color={rightDrawerPinned?.isPinned ? 'primary' : 'default'} onClick={handlePin}>
                    <PushPinOutlinedIcon />
                  </IconButton>
                </Tooltip>
            )}
            <Tooltip title={'Cancel'}>
              <IconButton onClick={handleCloseDrawer}>
                <CloseIcon />
              </IconButton>
            </Tooltip>
          </Toolbar>
          <div style={{margin: '0rem 1.5rem 1.5rem 1.5rem' }}>
            <Typography color={'primary.light'} variant='subtitle2'>
              Routing
            </Typography>
            <Typography color={theme.palette.mode === 'dark' ? 'primary.lighter' : 'primary.darker'} variant='h5'>
              {getSignDrawerTitle()}
            </Typography>
            <Typography style={{ margin: '1rem 0rem' }} variant='body2' color='textSecondary'>
              * Indicates required fields
            </Typography>
            <ToggleButtonGroupWrapped fullWidth color='primary' disabled={isLoading} value={signatureType} exclusive size='small' onChange={handleSignTypeChange}>
              <ToggleButton disabled={isSatDisabled} value='Sign'>SAT</ToggleButton>
              <ToggleButton disabled={isPartialDisabled} value='Partial'>
                PARTIAL
              </ToggleButton>
              <ToggleButton disabled={isKickDisabled} value='Kick'>KICK</ToggleButton>
              {processType === PROCESS_TYPES.P1 && currentRouting === P1_RECORDS_REVIEW ? <ToggleButton value='Audit'>AUDIT</ToggleButton> : undefined}
            </ToggleButtonGroupWrapped>
          </div>
        </AppBar>
        <DrawerContainer $width={isMobile ? '100%' : ''}>
          {isLoading ? (
              <Skeleton height={'100vh'} width={'100%'} style={{WebkitTransform:'scale(1,1)'}}/>
          ) : (
              <>
                <div style={{ gap: '.5rem', display: 'flex', flexDirection: 'column', margin: '1.5rem 0rem' }}>
                  {signatureType === 'Sign' ? generateSatSignatureFields() : signatureType === 'Partial' ? generatePartialSignatureFields() : generateKickSignatureFields()}

                  {PROCESS_TYPES.OTHER !== processType ? (
                      <>
                        {generateNonStructuralTypeSatFields(signatureNonStructuralFormCollections, handleNonStructuralSignatureFieldChangeCollections)}
                        <Typography sx={{ marginBottom: '1rem', marginTop: '1.5rem' }} variant='subtitle1'>
                          Do you have any further comments?{' '}
                        </Typography>
                        <TextField
                            variant='filled'
                            label='Comment'
                            multiline={true}
                            maxRows={2}
                            helperText={commentHelperText}
                            inputProps={{ maxLength: 44 }}
                            required={signatureType === 'Partial' || signatureType === 'Audit' || correctiveSign || isCommentRequired} //PMO1184 - Drop 3 corrective signs now require comment on all sign types
                            onChange={(e) => setNonStructuralComment(e.target.value)}
                            value={nonStructuralComment || ''}
                        />
                        {generateNonStructuralTypeSatFields(signatureNonStructuralForm.filter((oqe) => oqe.displayType === 'ATTACHMENT'))}
                      </>
                  ) : null}
                </div>
              </>
          )}
        </DrawerContainer>
        <div style={{ padding: '1rem 1.5rem' }}>
          <Button disabled={isSubmitDisabled || isValidating || isSignOffLoading || isLoading} variant='contained' fullWidth onClick={handleExecuteSign}>
            Submit {isSignOffLoading || isValidating ? <CircularProgress sx={{ marginLeft: '.25rem' }} size={25} /> : ''}
          </Button>
        </div>

        <Dialog open={selectCfOpen} onClose={(_, reason) => handleOnCfClose(reason)}>
          <DialogTitle>Select Correction Factor</DialogTitle>
          <DialogContent>
            <DialogContentText>You need to provide a Correction Factor in order continue with signing this record.</DialogContentText>
            <TextField
                select
                autoFocus
                required
                margin='dense'
                label='Correction Factor'
                fullWidth
                variant='standard'
                value={correctionFactor}
                onChange={(e) => setCorrectionFactor(parseFloat(e.target.value))}
            >
              {CORRECTION_FACTOR_VALUES.map((option) => {
                return (
                    <MenuItem key={option.label} value={option.value}>
                      {option.label}
                    </MenuItem>
                );
              })}
            </TextField>
          </DialogContent>
          <DialogActions>
            <Typography sx={{ alignItems: 'left', flex: 1, marginLeft: '1.5rem' }} variant='caption' color='textSecondary'>
              * Indicates required fields
            </Typography>

            <Button
                onClick={() => {
                  setSelectCfOpen(false);
                  handleClose();
                }}
            >
              Cancel
            </Button>
            <Button disabled={!correctionFactor} onClick={onCfSelectClick}>
              Select
            </Button>
          </DialogActions>
        </Dialog>
      </Drawer>
  );
}

function isStructuralSubmitDisabled(payload: PostCpjSignOffParameters, signatureType: SignType) {

  // console.log("signatureType:" + signatureType);
  // console.log("PAYLOAD:" + JSON.stringify(payload));

  //Partial signs always require a comment
  //Check 1
  if (signatureType === 'Partial' && !payload.comment) return true;

  //Check 2
  //Added as part of PMO-1165 Drop 2 follow-up.
  //CGOLDM-2499 - Special conditional checks for Backgouge structural routing sign that keys off of signers OQE answers.
  //Force enable/disable of Submit due to some special signer oqe entry conditions.  If NONE then proceed with Check 3
  const specialStructuralScenarios = getSpecialStructuralScenarios(payload);
  // console.log(specialStructuralScenarios);
  if (specialStructuralScenarios === SUBMIT_DISABLE_BG){
    return true;
  }
  else if(specialStructuralScenarios === SUBMIT_ENABLE_BG){
    return false
  }

  //Check 3 - Uses just the information returned from DXC oqe signatures service.
  if (payload.oqeFieldList.oqeField.some((oqe) => oqe.required === 'T' && !!!oqe.value)) return true;

  return false;
}

function checkForFillersOqeRequired(oqe: RoutingTypeOqe, isJointButtWeld: boolean, processType: string) {
  let isFillersRequired = false

  const value = oqe?.value as MapCollection

  Object.values(value).forEach((oqeFillerSet)=> {
    const counter = oqeFillerSet.Counter
    const fillerMic = oqeFillerSet.FillerMic
    const fillerMatType = oqeFillerSet.FillerMatType
    const fillerMatSize = oqeFillerSet.FillerMatSize

    const isRequired = counter == 1 ? processType === PROCESS_TYPES.P1 || (processType === PROCESS_TYPES.P2 && !isJointButtWeld) : false

    if(isRequired && !(fillerMic && fillerMatType && fillerMatSize)){
      isFillersRequired = true
    }
  })


  return isFillersRequired
}

function isNonStructuralSubmitDisabled(
    signatureNonStructuralForm: RoutingTypeOqe[],
    signatureNonStructuralFormCollections: RoutingTypeOqe[],
    signatureType: SignType,
    nonStructuralComment: string,
    currentRouting: string,
    signatures: SignatureWithOQESAndFiller[],
    rtKickCorrectedOqeValues: Map<string, string>,
    ersInfo: ErsInfo,
    currentLayer: string,
    currentWeldCountValue: string,
    isJointButtWeld: boolean,
    processType: string,
    isCommentRequired: boolean,
    correctiveSign: boolean,
    polyFirstLayer?: string,
    leadInstallReqObj?: LeadInstallRequirements,
    disableCollections?: boolean,
    relatedXrefs?: RelatedXref[],
    userBadge?: string,
    isSuper?: boolean,
    multipleSignersData?: ValidateMultipleSignersResponse | null,
    disableOqeChecks?: (field: RoutingTypeOqe) => (() => boolean)[],
    smc1?: string,
    smc2?: string

) {
  if ((signatureType === 'Partial' || signatureType === 'Audit' || isCommentRequired || (signatureType === 'Sign' && correctiveSign)) && !nonStructuralComment) return true;

  if (signatureType === 'Kick') {
    if(currentRouting !== P1_RT_VIEWER){
      if (signatureNonStructuralForm.filter((oqe) => validKickOQE(oqe)).some((oqe) => isOqeRequired(oqe, ersInfo, smc1, smc2) && !!!oqe.value)) {
        return true;
      } else {
        return false;
      }
    }
  }

  const fillersCollectionOqe = signatureNonStructuralForm.find((oqe) => oqe.oqe === "FILLERS_COLLECTION")
  if(fillersCollectionOqe?.value){
    if(checkForFillersOqeRequired(fillersCollectionOqe, isJointButtWeld, processType)){
      return true
    }
  }

  let filteredNonStructuralForm = signatureNonStructuralForm

  if(!(currentRouting === P1_RT_VIEWER && signatureType === 'Kick')){
    filteredNonStructuralForm = signatureNonStructuralForm
        .filter((oqe) => !oqe.oqe?.startsWith(KICK_IDENTIFIER))
  }

  if (
      filteredNonStructuralForm
          .filter((oqe) => isOQERequiredBasedOnParent(oqe, signatureNonStructuralForm))
          .some(
              (oqe) =>
                  isOqeRequired(oqe, ersInfo, smc1, smc2) &&
                  (disableOqeChecks && !isOQEDisabled(disableOqeChecks(oqe))) &&
                  !!!oqe.value &&
                  verifyValidOQE(
                      signatureType,
                      oqe,
                      currentRouting,
                      signatures,
                      rtKickCorrectedOqeValues,
                      ersInfo,
                      currentLayer,
                      currentWeldCountValue,
                      isJointButtWeld,
                      processType,
                      polyFirstLayer,
                      leadInstallReqObj,
                      disableCollections,
                      relatedXrefs,
                      userBadge,
                      isSuper,
                      multipleSignersData
                  )
          )
  )
    return true;

  if (
      signatureNonStructuralFormCollections.some(
          (oqe) =>
              isOqeRequired(oqe, ersInfo, smc1, smc2) &&
              !!!oqe.value &&
              verifyValidOQE(
                  signatureType,
                  oqe,
                  currentRouting,
                  signatures,
                  rtKickCorrectedOqeValues,
                  ersInfo,
                  currentLayer,
                  currentWeldCountValue,
                  isJointButtWeld,
                  processType,
                  polyFirstLayer,
                  leadInstallReqObj,
                  disableCollections,
                  relatedXrefs
              )
      )
  )
    return true;

  return false;
}

