import axios from "axios";
import {
    P2_REFIT,
    P2_FIT,
    P2_PRETACK,
    P2_TACK,
    P2_POSTTACK,
    P2_WELDROOT,
    P2_ROOT_NDT,
    P2_ROOT_UNSAT_CORRECTED,
    P2_REFIT_EVENT_CODE,
    P2_FIT_EVENT_CODE,
    P2_PRETACK_EVENT_CODE,
    P2_TACK_EVENT_CODE,
    P2_POSTTACK_EVENT_CODE,
    P2_WELDROOT_EVENT_CODE,
    P2_ROOTNDT_EVENT_CODE,
    P2_ROOT_UNSAT_CORRECTED_EVENT_CODE,
    MOBILE_ERS_BASE,
    CREDS_LOCAL,
    P1_REFIT,
    P1_FIT,
    P1_PRETACK,
    P1_TACK,
    P1_POSTTACK,
    P1_WELDROOT,
    P1_ROOT_NDT,
    P1_ROOT_KICK_CORRECTED,
    P1_REFIT_EVENT_CODE,
    P1_FIT_EVENT_CODE,
    P1_PRETACK_EVENT_CODE,
    P1_TACK_EVENT_CODE,
    P1_POSTTACK_EVENT_CODE,
    P1_WELDROOT_EVENT_CODE,
    P1_ROOTNDT_EVENT_CODE,
    P1_ROOT_KICK_CORRECTED_EVENT_CODE,
    P1,
    P2
    
} from "../../Constants";

export const initializeCPJPropertiesFile = () => {
    axios.get(`${MOBILE_ERS_BASE}/initialize`, CREDS_LOCAL)
        .then(response => {
            // console.log(JSON.stringify(response))
        })
        .catch(function (error) {
            console.log(error);
        });
}


export const postKafkaEvent = (xref, xrefSequence, currentRouting, user, information, foremanCode, processType) => {

    return axios
        .post(`${MOBILE_ERS_BASE}/postKafkaEvent`, getKafkaBody(xref, xrefSequence, currentRouting, user, information, foremanCode, processType), CREDS_LOCAL)
        .then(response => {
            console.log("Kafka Welder Qualification Post Response:")
            console.log(response);
        })
        .catch(e => {
            console.log(e);
        });


};


const getKafkaBody = (xref, xrefSequence, currentRouting, user, information, foremanCode, processType) => {

    const payload = {
        badge: user.badge,  //Need to get from SSO or personInfo Service //8 char max
        xref: xref, // 16 char max
        sequence: xrefSequence,  //8 char max
        event_code: convertRouting2EventCode(currentRouting, processType),     //128 char max
        foreman_code: foremanCode,  //From DXC CPJ info with details Service call on XREF  //16 char max, needs at least one whitespace space else 500 response
        department: user.departmentnumber,   //8 char max
        supervisor_badge: " ",  //From DXC CPJ info with details Service call on XREF  //8 char max, needs at least one whitespace space else 500 response
        lead_trade: information.leadTrade, //From DXC CPJ info with details Service call on XREF  // 8 char max
        ship: information.hull, //From DXC CPJ info with details Service call on XREF   // 4 char max
        work_order: information.order, //From DXC CPJ info with details Service call on XREF  //16 char max
        item_designator_type: "JOINT_NUMBER", //From DXC CPJ info with details Service call on XREF   //16 char max, has to be JOINT_NUMBER or BAY_NUMBER
        item_designator: information.jointNum, //From DXC CPJ info with details Service call on XREF, This maps to Joint Number  //16 char max
    }

    return payload;
}

//Function to take in current routing and map it to correct kafka event code to post message.
const convertRouting2EventCode = (currentRouting, processType) => {

    let kafkaEventCode = currentRouting;

    if(processType === P1){
        switch (currentRouting) {
            case P1_REFIT:
                kafkaEventCode = P1_REFIT_EVENT_CODE;
                break;
            case P1_FIT:
                kafkaEventCode = P1_FIT_EVENT_CODE;
                break;
            case P1_PRETACK:
                kafkaEventCode = P1_PRETACK_EVENT_CODE;
                break;
            case P1_TACK:
                kafkaEventCode = P1_TACK_EVENT_CODE;
                break;
            case P1_POSTTACK:
                kafkaEventCode = P1_POSTTACK_EVENT_CODE;
                break;
            case P1_WELDROOT:
                kafkaEventCode = P1_WELDROOT_EVENT_CODE;
                break;
            case P1_ROOT_NDT:
                kafkaEventCode = P1_ROOTNDT_EVENT_CODE;
                break;
            case P1_ROOT_KICK_CORRECTED:
                kafkaEventCode = P1_ROOT_KICK_CORRECTED_EVENT_CODE;
                break;
            default:
                // console.log("Default, no matches so return value passed in.")
                break;
        }
    }
    else if(processType === P2){
        switch (currentRouting) {
            case P2_REFIT:
                kafkaEventCode = P2_REFIT_EVENT_CODE;
                break;
            case P2_FIT:
                kafkaEventCode = P2_FIT_EVENT_CODE;
                break;
            case P2_PRETACK:
                kafkaEventCode = P2_PRETACK_EVENT_CODE;
                break;
            case P2_TACK:
                kafkaEventCode = P2_TACK_EVENT_CODE;
                break;
            case P2_POSTTACK:
                kafkaEventCode = P2_POSTTACK_EVENT_CODE;
                break;
            case P2_WELDROOT:
                kafkaEventCode = P2_WELDROOT_EVENT_CODE;
                break;
            case P2_ROOT_NDT:
                kafkaEventCode = P2_ROOTNDT_EVENT_CODE;
                break;
            case P2_ROOT_UNSAT_CORRECTED:
                kafkaEventCode = P2_ROOT_UNSAT_CORRECTED_EVENT_CODE;
                break;
            default:
                // console.log("Default, no matches so return value passed in.")
                break;
        }
    }




    return kafkaEventCode;
}
