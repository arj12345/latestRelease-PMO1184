
//This should map to Mobile ERS Authorization table within the Validion Checks Field.
//e.g. 
//{
//    "validations": ["CORNERSTONE", "MIC_CHECK", "WELDQUAL"]
//   }

export const WELDER_QUALIFIED = 'WELDQUAL';

export const welderQualValidationRequired = (requiredValidations) => {

    let welderQualificationRequired = false;
  
      requiredValidations&&requiredValidations.map(rv => {

        const validationsList = JSON.parse(rv.validationChecks).validations

        validationsList&&validationsList.map(vdl => {
            console.log(vdl)
            if(vdl === WELDER_QUALIFIED){
                welderQualificationRequired = true
            }
        })
      })

    return welderQualificationRequired;
  };
