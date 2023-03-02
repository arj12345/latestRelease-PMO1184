import { EBDT_BASE, CREDS_ERS } from '../../../../Constants';
import notify, {ERROR} from '../../../alerts/notifier';
import axios from 'axios';

// This class has the functions for the validation of pre heat and interpass temperatures

export const validatePreHeatAndInterpassTemps = (currentRouting, oqes, info, warningMessages, joint) => {
    if(currentRouting === "TACK" || currentRouting === "WELD INT OR FINAL" || currentRouting === "WELD ROOT"){
        const thickness2 = info.thickness2
        const techSheet = oqes.find(oqe => oqe.name === "TECH_SHEET")

        // if there is no defined value for thickness2, set it to 0
        if(!thickness2){
            thickness2 = 0
        }

        if(techSheet && techSheet.value.trim()){
            //web service call on tech sheet and thick2
            temperatureWebService(techSheet, thickness2, oqes, warningMessages, joint)
        }
        else{
            joint.executeSign()
        }
    }
}

const temperatureWebService = (techSheet, thickness2, oqes, warningMessages, joint) => {
    const wsURL = `${EBDT_BASE}/rest/cpj/temperatures/${techSheet.value}/${thickness2}/`;

    axios
      .get(wsURL, CREDS_ERS)
      .then(response => {

        if(response.data.status.status === "Success"){
            if(response.data.temperatures){
                //check pre heat and interpass oqes against response temps
                const preHeat1 = oqes.find(oqe => oqe.name === "PRE_HEAT_1")
                const interpass1 = oqes.find(oqe => oqe.name === "INTERPASS_1")
                const preHeat2 = oqes.find(oqe => oqe.name === "PRE_HEAT_2")
                const interpass2 = oqes.find(oqe => oqe.name === "INTERPASS_2")

                if(preHeat1 && preHeat1.value.trim() && interpass1 && interpass1.value.trim()){
                    let matchFound = false

                    let temp
                    for(temp of response.data.temperatures){

                        //if either of the fields are not a number, this is a non match
                        if(isNaN(temp.preheatMin) || isNaN(temp.interpassMax)){
                            continue
                        }
                        else{
                            const preHeatInt = parseInt(temp.preheatMin)
                            const interpassInt = parseInt(temp.interpassMax)

                            const preHeatOqeInt = parseInt(preHeat1.value)
                            const interpassOqeInt = parseInt(interpass1.value)

                            if(preHeatInt === preHeatOqeInt && interpassInt === interpassOqeInt){
                                matchFound = true
                            }
                        }
                    }
                    if(!matchFound){
                        warningMessages.current.push("Preheat 1 and Interpass 1 are not valid values for the recorded tech sheet.")
                    }
                }
                // if only one of the two values is filled out, present a warning
                else if((preHeat1 && preHeat1.value.trim() && !(interpass1 && interpass1.value.trim())) || (!(preHeat1 && preHeat1.value.trim()) && interpass1 && interpass1.value.trim())){
                    warningMessages.current.push("Cannot validate Preheat 1 and Interpass 1 oqes. Both oqes need to be filled out or both need to be left blank.")
                }

                if(preHeat2 && preHeat2.value.trim() && interpass2 && interpass2.value.trim()){
                    let matchFound = false
                    
                    let temp
                    for(temp of response.data.temperatures){
                        //if either of the fields are not a number, this is a non match
                        if(isNaN(temp.preheatMin) || isNaN(temp.interpassMax)){
                            continue
                        }
                        else{
                            const preHeatInt = parseInt(temp.preheatMin)
                            const interpassInt = parseInt(temp.interpassMax)

                            const preHeatOqeInt = parseInt(preHeat2.value)
                            const interpassOqeInt = parseInt(interpass2.value)

                            if(preHeatInt === preHeatOqeInt && interpassInt === interpassOqeInt){
                                matchFound = true
                            }
                        }
                    }
                    if(!matchFound){
                        warningMessages.current.push("Preheat 2 and Interpass 2 are not valid values for the recorded tech sheet.")
                    }
                }
                // if only one of the two values is filled out, present a warning
                else if((preHeat2 && preHeat2.value.trim() && !(interpass2 && interpass2.value.trim())) || (!(preHeat2 && preHeat2.value.trim()) && interpass2 && interpass2.value.trim())){
                    warningMessages.current.push("Cannot validate Preheat 2 and Interpass 2 oqes. Both oqes need to be filled out or both need to be left blank.")
                }
            }
            else{
                //warning that temps were not found for tech sheet + thickness
                warningMessages.current.push("No valid preheat/interpass temperatures were found for the recorded tech sheet.")
            }
        }
        else if(response.data.status.status === "Failed"){
            warningMessages.current.push("There was an error attempting to retrieve valid preheat/interpass temperature values for the recorded tech sheet.")
        }

        joint.executeSign()
      })
      .catch(function (error) {
        notify(error.toString(), ERROR);
        console.log(error);
      });
  };

  export const checkIfTempOqeRequired = (oqe, ufMaterialType1, ufMaterialType2) => {
    let oqeRequired = false

    // this commented out block is the old logic, leaving incase we need to switch back. changed 3/2/23
    // //both start with hy, set 1 of pre heat and interpass is required
    // if(ufMaterialType1 && ufMaterialType1.startsWith("HY") && ufMaterialType2 && ufMaterialType2.startsWith("HY")){
    //     if(oqe === "PRE_HEAT_1" || oqe === "INTERPASS_1"){
    //         oqeRequired = true
    //     }
    // }
    // //only mat type 1 is hy, set 1 or 2 of pre heat and interpass are required
    // else if(ufMaterialType1 && ufMaterialType1.startsWith("HY") && !(ufMaterialType2 && ufMaterialType2.startsWith("HY"))){
    //     oqeRequired = true
    // }
    // //only mat type 2 is hy, set 1 or 2 of pre heat and interpass are required
    // else if(!(ufMaterialType1 && ufMaterialType1.startsWith("HY")) && ufMaterialType2 && ufMaterialType2.startsWith("HY")){
    //     oqeRequired = true
    // }
    // // neither are hy, neither set 1 or 2 of pre heat and interpass are required
    
    //either start with hy, pre heat 2 and interpass 2 are required
    if((ufMaterialType1 && ufMaterialType1.startsWith("HY")) || (ufMaterialType2 && ufMaterialType2.startsWith("HY"))){
        oqeRequired = true
    }

    return oqeRequired
  }