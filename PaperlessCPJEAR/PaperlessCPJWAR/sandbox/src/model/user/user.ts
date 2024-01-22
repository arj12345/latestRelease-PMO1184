import { ReduxCache } from "../index";

export interface User {
    badge: string,
    userid: string,
    givenname: string,
    initials: string,
    surname: string,
    telephonenumber:string,
    mobile: string,
    title: string,
    depttitle: string,
    departmentnumber: string
}

export interface UserState extends Omit<ReduxCache, 'data'> {
    data: User | null
 }
 
 
