import { RoutingTypeOqe } from '../../../../model';

export type JSONValue = string | number | boolean | JSONObject | JSONArray;

export interface JSONObject {
  [x: string]: JSONValue;
}

export interface JSONArray extends Array<JSONValue> {}

export const checkForDefault = (
  oqe: RoutingTypeOqe,
  isDisabled: boolean,
  defaultValues: Map<string, string>,
  setDefaultValues: (map: Map<string, string>) => void,
  parentOQEsWithJSON: React.MutableRefObject<Map<string, JSONObject>>,
  parentOQEsDefaults: Map<string, string>,
  setParentOQEsDefaults: (map: Map<string, string>) => void,
  parentOQEsValues: Map<string, string>
) => {
  if (isDisabled) {
    if (oqe.additionalRequirements) {
      const json = JSON.parse(oqe.additionalRequirements);
      const defaultValue = json.defaultValue;
      setDefaultValues(new Map(defaultValues.set(oqe.oqe, defaultValue)));
    }
  } else {
    if (oqe.additionalRequirements) {
      const json = JSON.parse(oqe.additionalRequirements) as JSONObject;
      const parentOQEName = json?.parentOQE as string;
      if (parentOQEName) {
        //console.log("parentOQEName: " + parentOQEName)
        //console.log(parentOQEsDefaults)
        if (parentOQEsDefaults.has(parentOQEName)) {
          const parentJson = parentOQEsWithJSON.current.get(parentOQEName);

          const attributeGroups = parentJson?.attributeGroups ? parentJson.attributeGroups : null;

          if (attributeGroups) {
            let attribute;
            for (attribute of attributeGroups as JSONArray) {
              let validValues;
              const i = attribute as JSONObject;
              const action = i?.action;
              const childDefault = i.childDefault;

              if (action === 'DEFAULT') {
                const childOQEs = i.childOQES;
                //console.log("CHILD OQES")
                //console.log(i)
                //console.log(childOQEs)
                let j;
                for (j of childOQEs as JSONArray) {
                  if (j === oqe.oqe) {
                    validValues = i.values;
                  }
                }
              }
              if (validValues) {
                let k;
                for (k of validValues as JSONArray) {
                  const value = parentOQEsValues.get(parentOQEName);

                  //console.log("valid value / value")
                  //console.log(k + " / " + value)

                  if (k === value) {
                    //console.log("found a valid value")
                    //console.log("child default is " + childDefault)
                    //console.log("BEFOREEE PARENTOQES")
                    //console.log(parentOQEsDefaults)
                    // enable field
                    setDefaultValues(new Map(defaultValues.set(oqe.oqe, childDefault as string)));
                    //defaultValues.current.set(oqe.oqe, childDefault)
                    const map = new Map(parentOQEsDefaults);
                    map.delete(parentOQEName);
                    //console.log(map)
                    setParentOQEsDefaults(new Map(map));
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
};

export const getOQEsWithAdditionalReqs = (
  oqes: RoutingTypeOqe[],
  parentOQEsWithJSON: React.MutableRefObject<Map<string, JSONObject>>,
  parentOQEsValues: Map<string, string>,
  setParentOQEsValues: (map: Map<string, string>) => void,
  defaultValues: Map<string, string>,
  setDefaultValues: (map: Map<string, string>) => void
) => {

    let parentOQEsValuesMap = new Map()
    let defaultValuesMap = new Map()

    oqes &&
      oqes.forEach((oqe, index) => {
        if (oqe.additionalRequirements) {
          let json = JSON.parse(oqe.additionalRequirements);
          const oqeName = oqe.oqe;

          if (json.attributeGroups) {
            //If json contains attributeGroups, we know it is a parent OQE
            // We need to capture this parent oqe value right from the start, since some components like radio buttons
            // are defaulted to "NO" we also need to see if any child oqe defaulting depends on that component
            if (json.defaultValue) {
              parentOQEsValuesMap.set(oqeName, json.defaultValue);
              defaultValuesMap.set(oqeName, json.defaultValue);
              let i;
              for (i of json.attributeGroups) {
                if (i.action === 'DEFAULT') {
                  let j;
                  for (j of i.values) {
                    if (json.defaultValue === j) {
                      let k;
                      for (k of i.childOQES) {
                        defaultValuesMap.set(k, i.childDefault);
                      }
                    }
                  }
                }
              }
            }
            parentOQEsWithJSON && parentOQEsWithJSON.current.set(oqeName, json); // set JSON or attribute groups? to map with oqe name
          } else {
            if (json.defaultValue) {
              // if this is just a child default value, then set it
              defaultValuesMap.set(oqeName, json.defaultValue);
            }
          }
        }
      });

    setParentOQEsValues(parentOQEsValuesMap)
    setDefaultValues(defaultValuesMap)

  return Promise.resolve();
};

export interface GroupAttributes {
  values: string[];
  action: string;
  childOQES: string[];
}

export function getAttributeGroups(additionalRequirements: string | null): GroupAttributes[] {
  if (additionalRequirements) {
    return JSON.parse(additionalRequirements)?.attributeGroups || [];
  }
  return [];
}

export function getParentOQE(additionalRequirements: string | null): string | undefined {
  if (additionalRequirements) {
    return JSON.parse(additionalRequirements)?.parentOQE;
  }
  return undefined;
}

export function isOQERequiredBasedOnParent(oqe: RoutingTypeOqe, oqes: RoutingTypeOqe[]): boolean{
    const parentOqe = getParentOQE(oqe.additionalRequirements);
    if(parentOqe){
      const parentOQEObj = oqes.find(oqe=>oqe.oqe === parentOqe );
      if(parentOQEObj){
        const attributeGroups = getAttributeGroups(parentOQEObj.additionalRequirements);
        const childOqeAttribute =  attributeGroups.find(att=>att.childOQES?.includes(oqe.oqe));
        if(childOqeAttribute){
          if(!(childOqeAttribute.action === 'ENABLE' && childOqeAttribute.values?.includes(parentOQEObj.value))){
              return false;
          }
        }
      }
    }
    return true;
}

export function checkForSuperUserOverride (oqe: RoutingTypeOqe){
  const additionalReqsObj = JSON.parse(oqe.additionalRequirements)

  return additionalReqsObj?.superUserOverride
}

export function checkForErrorAllowNo(oqe: RoutingTypeOqe) {
  const additionalReqsObj = JSON.parse(oqe.additionalRequirements)

  return additionalReqsObj?.allowNo === false && oqe.value === "NO"
}
