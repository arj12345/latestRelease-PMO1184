import { ReduxCache } from "../../redux/common"


export interface Permissions {
    isSuperUser: string
    isAuthorizedForAttDelete: string
    isAuthorizedForAttAdd: string
}

export interface PermissionsState extends Omit<ReduxCache, 'data'> {
    data: Permissions | null
 }
 
 
