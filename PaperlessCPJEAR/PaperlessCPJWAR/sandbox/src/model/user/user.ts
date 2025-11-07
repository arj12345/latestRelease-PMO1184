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

export interface UserProfile {
    shortId: string,
    firstName: string,
    lastName: string,
    fullName: string,
    middleInitial: string,
    company: string,
    department: string,
    departmentName: string,
    email: string,
    badgeNumber: string,
    qualifiedBadgeNumber: string,
    jobTitle: string,
    telephoneNumber: string
}

export interface UserState extends Omit<ReduxCache, 'data'> {
    data: User | null
 }

export interface UserProfileState extends Omit<ReduxCache, 'data'> {
    data: UserProfile | null
}
 
