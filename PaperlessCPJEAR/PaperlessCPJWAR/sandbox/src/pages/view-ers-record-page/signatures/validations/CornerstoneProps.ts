import { AlertProps } from "@d604/origin-ui"
import { DispatchType } from "../../../../redux/store"

export interface CornerStoneProps {
  userBadge: string,
  isSuperUser: boolean
  setExpiredTraining: React.Dispatch<React.SetStateAction<boolean>>
  dispatch: DispatchType
  handleAddAlert: (alert: AlertProps) => void
  // warningMessageComponent: JSX.Element
}
