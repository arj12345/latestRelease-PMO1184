import {
  SignaturesOQES,
  SignWithOQESRequestParams,
  User,
  ErsInfo,
  SignatureWithOQESAndFiller,
  isSignatureWithOQESAndFiller
} from "../model";
import {AccordionRoutingSignature} from "../model/general/AccordionRouting";

export const oneAURecord = (record : AccordionRoutingSignature | SignatureWithOQESAndFiller, userInfo: User, signTypeAU : string,
                            ersInfo: ErsInfo, processType : string, stopLightStatus?: string | null) => {
    const {badge: userBadge, surname} = userInfo;
    const {jointNum: jointNumber, hull, leadTrade, foremanCode, order} = ersInfo;
    const {xrefId, xrefSeq, id, correctiveSignerId, correctiveSignerBadge, modifiedTime, username, badge, routingType, subRoute} =
                                                        isSignatureWithOQESAndFiller(record)? record.signature : record;
    const auRecord: SignWithOQESRequestParams = {
      processType: processType,
      originalSignatureId: id,
      condition: "",
      jointNumber: jointNumber,
      hull: hull,
      routingSignatureRecord: {
        xrefId: xrefId,
        xrefSeq: xrefSeq,
        signType: signTypeAU,
        username: surname.toUpperCase(), // Single Sign On ID
        badge: userBadge,  // SS Badge
        correctiveSignerId: correctiveSignerId ? correctiveSignerId : username,  //Corrective user from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
        correctiveSignerBadge: correctiveSignerBadge ? correctiveSignerBadge : badge,  //Corrective badge from original sign.  On following Prev and Kicks on Prevs pass the orig corrective signer through.
        routingType: routingType,
        subRoute: subRoute? subRoute : null,
        comments: "",
        dateTime: null,
        id: null,
        changeNumber: null,
        modifiedTime: null,
        adminSignType: null,
        pending: null,
        kicked: null
      },
      attachmentOQEs: [],
      oqeCollections: getCollectionOQEsFormattedList(record.oqesCollection),
      adminUpdatePrevsList: [],
      signDetails: "",
      foremanCode: foremanCode,
      leadTrade: leadTrade,
      workOrder: order,
      deptNumber: "",
      stopLightStatus: stopLightStatus ?? "",
      correctiveSign: false,
      exclusionInspection: false,
      lastModified: modifiedTime ?? ""
    };
    // console.log("One AU Record " + record.correctiveSignerBadge + " Corrective Signer=" + record.correctiveSignerId);
    return auRecord;
};


  export const getCollectionOQEsFormattedList = (collectionOQEs : SignaturesOQES[]) => {
    // const collectionOQEsData = [] ;
    let collectionOQEsData: any[] = [];
  
    collectionOQEs.map((oqes) => {
  
      const oqeCollectionRecord = {
        id: {
          signatureId: oqes.id.signatureId,
          counter1: oqes.id.counter1,
          counter2: oqes.id.counter2,
          xrefSeq: oqes.id.xrefSeq,
          xrefId: oqes.id.xrefId,
          attachmentId: oqes.id.attachmentId,
        },
        collectionName: oqes.collectionName,
        displayName: oqes.displayName,
        name: oqes.name,
        value: oqes.value,
        oqeType: oqes.oqeType
      };
  
      collectionOQEsData.push(oqeCollectionRecord)
    });
  
    return collectionOQEsData
  };