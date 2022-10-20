


const removeFieldFromArray = (array, value) => {
  const index = array && array.indexOf(value);
  if (index > -1) {
    array.splice(index, 1);
  }
}

export const getOQEsWithAdditionalReqs = (oqes, parentOQEsWithJSON, parentOQEsValues, setParentOQEsValues, defaultValues, setDefaultValues) => {
  {
    oqes && oqes.map((oqe, index) => {
      if (oqe.additionalRequirements) {
        let json = JSON.parse(oqe.additionalRequirements)
        const oqeName = oqe.oqe

        if (json.attributeGroups) { //If json contains attributeGroups, we know it is a parent OQE
          // We need to capture this parent oqe value right from the start, since some components like radio buttons
          // are defaulted to "NO" we also need to see if any child oqe defaulting depends on that component
          if (json.defaultValue) {
            setParentOQEsValues(new Map(parentOQEsValues.set(oqeName, json.defaultValue)))
            setDefaultValues(new Map(defaultValues.set(oqeName, json.defaultValue)))
            let i
            for (i of json.attributeGroups) {
              if (i.action === "DEFAULT") {
                let j
                for (j of i.values) {
                  if (json.defaultValue === j) {
                    let k
                    for (k of i.childOQES) {
                      setDefaultValues(new Map(defaultValues.set(k, i.childDefault)))
                    }
                  }
                }
              }
            }
          }
          parentOQEsWithJSON && parentOQEsWithJSON.current.set(oqeName, json) // set JSON or attribute groups? to map with oqe name
        }
        else {
          if (json.defaultValue) { // if this is just a child default value, then set it
            setDefaultValues(new Map(defaultValues.set(oqeName, json.defaultValue)))
          }
        }
      }
    }
    )
  }
  return Promise.resolve()
}

export const disableBasedOnAdditionalReqs = (oqe, childMember, collectionCount, disabledFields, parentOQEsWithJSON, parentOQEsValues) => {
  if (oqe.additionalRequirements) {

    const json = JSON.parse(oqe.additionalRequirements)
    const parentOQEName = json.parentOQE

    if (parentOQEName) {
      const parentJson = parentOQEsWithJSON && parentOQEsWithJSON.current.get(parentOQEName)
      const attributeGroups = parentJson && parentJson.attributeGroups ? parentJson.attributeGroups : null

      if (attributeGroups) {

        let enableFound = false
        let i
        let validValues
        for (i of attributeGroups) {
          const action = i.action

          if (action === "ENABLE") {
            enableFound = true
            const childOQEs = i.childOQES
            //console.log("CHILD OQES")
            //console.log(i)
            //console.log(childOQEs)
            let j
            for (j of childOQEs) {
              if (j === oqe.oqe) {
                validValues = i.values
              }
            }
          }
        }

        if (enableFound === true) {
          let k
          for (k of validValues) {
            const value = parentOQEsValues.get(parentOQEName)
            //console.log("valid value / value")
            //console.log(k + " / " + value)

            if (k === value) {
              //console.log("found a valid value")
              // enable field

              removeFieldFromArray(disabledFields.current, oqe.oqe)
              return false
            }
          }
          // disable the field, no valid values
          // also return the field to default

          disabledFields.current.push(oqe.oqe)
          return true
        }
        else {//in this case the parent has attribute groups, but none of them are the enable/disable type

          removeFieldFromArray(disabledFields.current, oqe.oqe)
          return false
        }
      }
    }
  }
  // keep field enabled, this oqe doesnt need to look at enable/disable logic since it has no additional requirements
  removeFieldFromArray(disabledFields && disabledFields.current, oqe.oqe)
  return false
}

export const checkForDefault = (oqe, isDisabled, defaultValues, setDefaultValues, parentOQEsWithJSON, parentOQEsDefaults, setParentOQEsDefaults, parentOQEsValues) => {
  if (isDisabled) {
    if (oqe.additionalRequirements) {
      const json = JSON.parse(oqe.additionalRequirements)
      const defaultValue = json.defaultValue
      setDefaultValues(new Map(defaultValues.set(oqe.oqe, defaultValue)))
    }
  }
  else {
    if (oqe.additionalRequirements) {
      const json = JSON.parse(oqe.additionalRequirements)
      const parentOQEName = json.parentOQE
      if (parentOQEName) {
        //console.log("parentOQEName: " + parentOQEName)
        //console.log(parentOQEsDefaults)
        if (parentOQEsDefaults.has(parentOQEName)) {
          const parentJson = parentOQEsWithJSON.current.get(parentOQEName)

          const attributeGroups = parentJson.attributeGroups ? parentJson.attributeGroups : null

          if (attributeGroups) {

            let i
            for (i of attributeGroups) {
              let validValues
              const action = i.action
              const childDefault = i.childDefault

              if (action === "DEFAULT") {
                const childOQEs = i.childOQES
                //console.log("CHILD OQES")
                //console.log(i)
                //console.log(childOQEs)
                let j
                for (j of childOQEs) {
                  if (j === oqe.oqe) {
                    validValues = i.values
                  }
                }
              }
              if (validValues) {
                let k
                for (k of validValues) {
                  const value = parentOQEsValues.get(parentOQEName)

                  //console.log("valid value / value")
                  //console.log(k + " / " + value)

                  if (k === value) {
                    //console.log("found a valid value")
                    //console.log("child default is " + childDefault)
                    //console.log("BEFOREEE PARENTOQES")
                    //console.log(parentOQEsDefaults)
                    // enable field
                    setDefaultValues(new Map(defaultValues.set(oqe.oqe, childDefault)))
                    //defaultValues.current.set(oqe.oqe, childDefault)
                    const map = new Map(parentOQEsDefaults)
                    map.delete(parentOQEName)
                    //console.log(map)
                    setParentOQEsDefaults(new Map(map))
                    //parentOQEsDefaults.delete(parentOQEName)
                    //console.log("AFTERRR PARENTOQES")
                    //console.log(parentOQEsDefaults)
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}


export const checkForCorrectiveSignAdditionalReqs = (oqe) => {
  let disableOQE = false;

  if (oqe.additionalRequirements) {
    const json = JSON.parse(oqe.additionalRequirements)
    if (json.disableForCorrective) {
      if (json.disableForCorrective == true) {
        disableOQE = true
      }
    }
  }

  return disableOQE
}