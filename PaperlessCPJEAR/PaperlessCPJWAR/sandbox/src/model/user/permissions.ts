import { ReduxCache } from "../../redux/common"


type PermissionOption = 'Y' | 'N'
export interface Permissions {
    isSuperUser: PermissionOption
    isAuthorizedForAttDelete: PermissionOption
    isAuthorizedForAttAdd: PermissionOption
}

export interface PermissionsState extends Omit<ReduxCache, 'data'> {
    data: Permissions | null
 }
 
 
