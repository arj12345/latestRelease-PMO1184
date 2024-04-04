import { ErsDetails, ErsInfo, RoutingTypeOqe, User } from "../../../../model"
import { RequiredValidations, RequiredValidationsState } from "../../../../model/internal/Miscellaneous"
import { DispatchType } from "../../../../redux/store"
import { ErrorType } from "../SignRoutingStepDrawer"

export interface SignDrawerValidationProps {
  userInfo: User
  ersDetails: ErsDetails, 
  ersInfo: ErsInfo,
  currentRouting: string, 
  signatureType: string,
  oqe?: RoutingTypeOqe | null, 
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>,
  requiredValidations: any , 
  signatureNonStructuralForm: RoutingTypeOqe[], 
  dispatch: DispatchType, 
}
