import { AlertProps } from "@d604/origin-ui"
import { DispatchType } from "../../../../redux/store"
import { WelderQualParameters } from "../../../../model/ers/Ers"

export interface WeldProcedureProps {
  userBadge: string,
  isSuperUser: boolean
  setExpiredTraining: React.Dispatch<React.SetStateAction<boolean>>
  dispatch: DispatchType
  handleAddAlert: (alert: AlertProps) => void
}

export interface WeldProcedureSigningProps {
  dispatch: DispatchType
  welderQualParameters: WelderQualParameters
}
