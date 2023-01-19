


//Internal GDEB available public information 
//http://elbsrvgro741.us-ct-eb01.gdeb.com/ad_html/ebwebprojs/docs/Desktop_roles_testing.htm
//https://conflu1.ebnet.gdeb.com:8443/display/CADCAMG/Groups+Users+And+Service+Accounts

export const SINGLE = "LDAP?test1" 
export const SINGLE_NEW = "LDAP?test12345" 
export const DOUBLE = "LDAP?test1LDAP?test1"

export const PLANNER ={auth: { username: "planner", password: SINGLE} };
export const EQACPJ ={auth: { username: "eqacpj", password: SINGLE} };
export const EQACPJSIGN ={auth: { username: "eqacpjsign", password: SINGLE} };
export const CPJ_SUPER ={auth: { username: "CPJ_U_Super", password: SINGLE_NEW} };
export const CPJ_SUPER_P2 ={auth: { username: "CPJ_U_Super_P2", password: SINGLE_NEW} };
export const CPJ_U_ISSUE ={auth: { username: "cpj_u_Issue", password: SINGLE_NEW} };
export const CPJ_FIT ={auth: { username: "CPJ_U_Fit", password: SINGLE_NEW} };
export const CPJ_U_CC ={auth: { username: "cpj_u_cc", password: SINGLE_NEW} };
export const CPJ_U_AU ={auth: { username: "CPJ_U_AU", password: SINGLE_NEW} };


// Shielding record signing in Mobile ERS
export const NQCE_Review ={auth: { username: "enqcerev", password: DOUBLE} };
export const POLY_SuperAdmin ={auth: { username: "eplysadm", password: DOUBLE} };
export const POLY_Supervisor ={auth: { username: "eplysadm", password: DOUBLE} };
export const POLY_Install ={auth: { username: "eplyinst", password: DOUBLE} };
export const POLY_InspNQCI ={auth: { username: "eplynqci", password: DOUBLE} };
export const LEAD_SuperAdmin ={auth: { username: "eledsadm", password: DOUBLE} };
export const LEAD_Supervisor ={auth: { username: "eledsupv", password: DOUBLE} };
export const LEAD_ROAssign ={auth: { username: "eledropr", password: DOUBLE} };
export const LEAD_LeadTrade ={auth: { username: "eledltrd", password: DOUBLE} };
export const LEAD_InspNQCI ={auth: { username: "elednqci", password: DOUBLE} };
