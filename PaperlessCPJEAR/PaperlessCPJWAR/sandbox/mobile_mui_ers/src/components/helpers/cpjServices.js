import axios from "axios";
import {
    MOBILE_ERS_BASE,
    CREDS_LOCAL,
} from "../../Constants";


export const initializeCPJPropertiesFile = () => {
    axios.get(`${MOBILE_ERS_BASE}/initialize`, CREDS_LOCAL)
        .then(response => {
            console.log(JSON.stringify(response))
        })
        .catch(function (error) {
            console.log(error);
        });
}