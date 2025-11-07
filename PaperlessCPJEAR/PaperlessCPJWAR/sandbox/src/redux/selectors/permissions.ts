import { RootState } from "../store";

export const selectPermissions = (state: RootState, processType: string) => state.permissions.permissionsByProcessType?.[processType];