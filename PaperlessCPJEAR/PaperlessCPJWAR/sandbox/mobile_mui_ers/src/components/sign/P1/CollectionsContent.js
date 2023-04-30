import Grid from "@material-ui/core/Grid";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";
import { P1_RT_SHOOTER, P1_RT_VIEWER, P1_RT_KICK_CORRECTED } from "./../../../Constants";
import { validKickOQE } from "../../helpers/cpjOQEValidator";


// CGOLDM-2127 Requirement to prefill all Collection Station Names with value.  e.g. STATION 1
export const getPrefillOQEValue = (collectionCount, uniqueOQEName) => {

  let preFillOQEValue;

  preFillOQEValue = collectionCount && (uniqueOQEName.includes("STATION_NAME")) && `STATION ${collectionCount}`

  return preFillOQEValue;
}

// CGOLDM-2127 get collection type title
export const getCollectionType = (currentRouting) => {

  let collectionTitle = "N/A"

  if (currentRouting === P1_RT_VIEWER || currentRouting === P1_RT_KICK_CORRECTED) {
    collectionTitle = "STATION"
  }

  return collectionTitle;
}

// CGOLDM-2127 get number members based on current routing.  Currently for P1 only special collections with members case is on RT VIEWER routing
export const getNumberOfMembers = (signatures, currentRouting) => {

  let numberOfMembers = 0;

  if (currentRouting === P1_RT_VIEWER || currentRouting === P1_RT_KICK_CORRECTED) {  //On RT VIEWER get Number of Stations OQE from RT SHOOTER
    numberOfMembers = getNumberOfStations(signatures);
  }

  return numberOfMembers;
}

export const getRTViewerStationName = (signatures, collectionCount) => {

  let stationNameValue = ""

  const validRTViewerSigns = signatures.filter(s => s.signature.routingType === P1_RT_VIEWER && s.signature.signType === "K");

  //If there are more than one valid RT Shooter routings we only want to get the value of the last good sign per criteria rules 
  const oqes = validRTViewerSigns && (validRTViewerSigns.length > 0) && validRTViewerSigns[validRTViewerSigns.length - 1].oqesCollection

  const stationNameOqe = oqes && oqes.filter(oqe => oqe.collectionName.includes("RT_STATIONS_COLLECTION") && oqe.id.counter1 === collectionCount && oqe.name.includes("STATION_NAME"));

  if (stationNameOqe && stationNameOqe[0]) {
    stationNameValue = stationNameOqe[0].value
  }

  return stationNameValue
}


// CGOLDM-2127 get number of Stations for P1 NN from RT SHOOTER routing.  Use for RT Viewer collections oqe processing.
export const getNumberOfStations = (signatures) => {
  let numberOfStations = 0

  const validRTShooterSigns = signatures.filter(s => s.signature.routingType === P1_RT_SHOOTER && (s.signature.signType === "S" || s.signature.signType === "P") && s.signature.kicked !== "K");

  //If there are more than one valid RT Shooter routings we only want to get the value of the last good sign per criteria rules
  const lastValidSignIndex = validRTShooterSigns && (validRTShooterSigns.length > 0) ? (validRTShooterSigns.length - 1) : 0;

  const oqes = validRTShooterSigns && (validRTShooterSigns.length > 0) && validRTShooterSigns[validRTShooterSigns.length - 1].oqesCollection

  const numberOfStationsOQE = oqes && oqes.filter(o => o.name === "NUM_STATIONS");

  numberOfStations = numberOfStationsOQE && numberOfStationsOQE[0].value

  // console.log("Number of Stations: " + numberOfStations)

  return numberOfStations;
}

export const getChildsParent = (additionalRequirements) => {

  let collectionParent = [];

  if (additionalRequirements) {
    let json = JSON.parse(additionalRequirements)
    json.collectionParent && (collectionParent = json.collectionParent)
  }
  return collectionParent;
}

export const oqeIsChildOfCollection = (oqe) => {

  let validation = false;

  let collectionParent;

  const ar = oqe.additionalRequirements;

  if (ar) {
    let json = JSON.parse(ar)
    json.collectionParent && (collectionParent = json.collectionParent)

    //If a collection Parent was found in additional req. field
    collectionParent && (validation = true)
  }

  return validation;
}

const CollectionsContent = ({
  signatureType,
  cpjRequiredOQEs,
  groupOQECollections,
  oqeFieldMap,
  numberOfMembers,
  collectionType,
  disableCollections,
}) => {

if(disableCollections){
  return null;
}

  const getChildsParent = (additionalRequirements) => {

    let collectionParent = [];

    if (additionalRequirements) {
      let json = JSON.parse(additionalRequirements)
      json.collectionParent && (collectionParent = json.collectionParent)
    }
    return collectionParent;
  }

  const getCollectionMembers = (additionalRequirements) => {

    let collectionMembers = [];

    if (additionalRequirements) {
      let json = JSON.parse(additionalRequirements)
      if (json.collectionMembers) {
        collectionMembers = json.collectionMembers;
      }

    }

    return collectionMembers;
  }

  const getCollectionType = (additionalRequirements) => {

    let collectionType = [];

    if (additionalRequirements) {
      let json = JSON.parse(additionalRequirements)
      if (json.collectionType) {
        collectionType = json.collectionType;
      }

    }

    return collectionType;
  }

  const getMembers = (numberOfMembers, collectionType) => {

    let members = [];

    for (let count = 1; count <= numberOfMembers; count++) {
      members.push(`${collectionType} ${count}`)
    }

    console.log(collectionType + " Members: " + members)

    return members;
  }

  //Get and Show all Collection members in Sign Drawer
  const getAndShowCollectionMembers = (signatureType, cpjRequiredOQEs, groupOQECollections, oqeFieldMap) => {

    const collectionDisplay = []

    cpjRequiredOQEs.map((oqe, index) => {
      if ((signatureType === "Kick" && validKickOQE(oqe)) || (signatureType === "SAT" || signatureType === "Partial")) {

        if (oqe.displayType === "COLLECTION") {
          const oqeCollectionMembers = getCollectionMembers(oqe.additionalRequirements);

          //If the DB additionalRequirements field have any members map through each child member of the collection and display it correctly.
          console.log(oqe.oqe + " collection  contains " + oqeCollectionMembers.length + " oqes per collection.")

          const members = getMembers(numberOfMembers, collectionType);

          groupOQECollections.current = { "name": oqe.oqe, "oqeMembers": oqeCollectionMembers, "members": members, "type": collectionType, "displayType2": oqe.displayType2 };

          members.map((member, memberIndex) => {
            memberIndex++ //Start at one
            collectionDisplay.push(

              <Typography key={memberIndex} variant="h6" >
                {member + ".  " + oqe.oqeDisplayname}
              </Typography>
            )

            //For Each member get the oqe DB record definition and display accordingly.
            oqeCollectionMembers.map((member, index) => {
              // console.log("Child OQE within Parent: " + member);
              const oqeTableRecord = cpjRequiredOQEs.filter(o => (o.oqe === member));

              if (oqeTableRecord[0]) {  //Important to check this since if the DB collectionMembers list is not setup correctly with the children then could cause a crash!!
                collectionDisplay.push(
                  <Grid key={member + memberIndex} item xs={12}>
                    {oqeFieldMap(oqeTableRecord[0], index, memberIndex)}
                  </Grid>
                )
              }
            })
          })
        }
      }
    }
    )


    return (
      <>
        <Grid item xs={12}>
          <Grid container item xs={12} spacing={1}>
            {collectionDisplay}
          </Grid>
        </Grid>
      </>
    )
  }

  return (
    <>
      {getAndShowCollectionMembers(signatureType, cpjRequiredOQEs, groupOQECollections, oqeFieldMap)}
    </>
  );
};

export default CollectionsContent;
