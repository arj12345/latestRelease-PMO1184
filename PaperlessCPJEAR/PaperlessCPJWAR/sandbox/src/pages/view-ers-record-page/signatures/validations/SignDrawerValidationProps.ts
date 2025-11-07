import {
  ErsDetails,
  ErsInfo,
  RoutingTypeOqe,
  SignatureWithOQESAndFiller,
  SignWithOQESRequestParams,
  User
} from "../../../../model"
import {Override, RequiredValidations, RequiredValidationsState} from "../../../../model/internal/Miscellaneous"
import { DispatchType } from "../../../../redux/store"
import {ErrorsAndWarnings, ErrorType, WarningType} from "../SignRoutingStepDrawer"

export interface SignDrawerValidationProps {
  userInfo: User
  ersDetails: ErsDetails, 
  ersInfo: ErsInfo,
  currentRouting: string, 
  signatureType: string,
  oqe?: RoutingTypeOqe | null, 
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>,
  setWarnings: React.Dispatch<React.SetStateAction<WarningType>>,
  requiredValidations: any , 
  signatureNonStructuralForm: RoutingTypeOqe[], 
  dispatch: DispatchType,
  overrides?: Override[],
  isSuper: boolean,
  errorsAndWarnings: ErrorsAndWarnings,
  signatures: SignatureWithOQESAndFiller[]
}
