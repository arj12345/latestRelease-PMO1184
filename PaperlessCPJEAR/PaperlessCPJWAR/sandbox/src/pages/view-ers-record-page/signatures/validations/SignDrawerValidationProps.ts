import { ErsDetails, RoutingTypeOqe, User } from "../../../../model"
import { RequiredValidations } from "../../../../model/internal/Miscellaneous"
import { DispatchType } from "../../../../redux/store"
import { ErrorType } from "../SignRoutingStepDrawer"

export interface SignDrawerValidationProps {
  userInfo: User
  ersDetails: ErsDetails, 
  currentRouting: string, 
  signatureType: string,
  oqe: RoutingTypeOqe, 
  setErrors: React.Dispatch<React.SetStateAction<ErrorType>>,
  requiredValidations: RequiredValidations[], 
  signatureNonStructuralForm: RoutingTypeOqe[], 
  dispatch: DispatchType, 
}
