import { NORMAL_OQE, WELDINT_OR_FINAL } from "../../../constants/Strings";
import { D604DateFormat } from "../../../utils/DateFormatter";
import {SignaturesOQES, SignatureWithOQESAndFiller} from "../../../model";

function getWeldLayer(oqes: string | any[]) {
    let layer = 0;
    for (let j = 0; j < oqes.length; j++) {
        const oqeName = oqes[j].name;
        if (oqeName === "WELD_LAYER") {
            layer = oqes[j].value;
            break
        }
    }
    return layer
}

function getIntOrFinalLayer(oqes: SignaturesOQES[]) {

    const finalLayerOqe = oqes.find((o) => o.name === "FINAL_LAYER")

    if(finalLayerOqe?.value){
        if(finalLayerOqe.value === "YES"){
            return "Final"
        }
        if(finalLayerOqe.value === "NO"){
            return "Intermediate"
        }
    }

    return ""
}

const getFillerCollectionCounts = (allPreviousFillers: SignaturesOQES[]) => {

    const uniqueCollectionCount: any[] = []

    allPreviousFillers && allPreviousFillers.map((prevFiller) => {
      uniqueCollectionCount.push(prevFiller.id.counter1)
    })
    
    return [...new Set(uniqueCollectionCount)]
  };

export default function parseSignatures(cpjSignatures: SignatureWithOQESAndFiller[], sequence: string) {
    const signatures = [];
    let j = 1;
    for (let i = 0; i < cpjSignatures.length; i++) {
        const rawSignatures = cpjSignatures[i].signature;
        // const oqes = cpjSignatures[i].oqes
        const oqesCollection = cpjSignatures[i].oqesCollection;
        // const oqesFillers = cpjSignatures[i].fillers

        const xrefSeq = rawSignatures.xrefSeq;
        if (xrefSeq.trim() === sequence.trim()) {
            let routingType = rawSignatures.routingType;
            if (routingType === WELDINT_OR_FINAL) {
                //get the weld layer and append it to the end of the routing type
                const layer = " - " + getIntOrFinalLayer(oqesCollection) + " Layer ";
                routingType += layer
            }
            else if (routingType === "PLY LAYER" || routingType === "PLY CHECK") {
                const layer = " - Layer " + rawSignatures.subRoute;
                routingType += layer
            }
            const adminSignType = rawSignatures.adminSignType;
            const sigBadge = rawSignatures.badge;
            const changeNumber = rawSignatures.changeNumber;
            // 
            let comments = rawSignatures.comments;
            if (comments === null || comments === undefined) {
                comments = ""
            }
            //const correctiveSignerBadge = rawSignatures.correctiveSignerBadge
            //const correctiveSignerId = rawSignatures.correctiveSignerId
            const dateTime = D604DateFormat(rawSignatures.dateTime);
            const id = rawSignatures.id;
            let kicked = rawSignatures.kicked;
            if (kicked === null || kicked === undefined) {
                kicked = ""
            }
            let rawModifiedTime = rawSignatures.modifiedTime;
            if (rawModifiedTime === null || rawModifiedTime === undefined) {
                rawModifiedTime = ""
            }
            let modifiedTime = "";
            if (rawModifiedTime.trim() !== "") {
                modifiedTime = D604DateFormat(rawModifiedTime)
            }
            //const pending = rawSignatures.pending
            const signType = rawSignatures.signType;
            //const subRoute = rawSignatures.subRoute
            const username = rawSignatures.username;
            //const xrefId = rawSignatures.xrefId

            const newLine = [
                { content: j, styles: { fontStyle: 'bold' } },
                { content: routingType, styles: { fontStyle: 'bold' } },
                { content: signType, styles: { fontStyle: 'bold' } },
                { content: kicked, styles: { fontStyle: 'bold' } },//
                { content: comments, styles: { fontStyle: 'bold' } },//
                { content: username, styles: { fontStyle: 'bold' } },
                { content: sigBadge, styles: { fontStyle: 'bold' } },
                { content: dateTime, styles: { fontStyle: 'bold' } },
                { content: modifiedTime, styles: { fontStyle: 'bold' } }
            ];
            signatures.push(newLine);
            j++;
            //130 characters across to work with
            const totalOQEs = [];
            if (oqesCollection.length > 0) {
                const OQELabel = ["", { content: "OQES:", styles: { halign: 'right' } }];
                totalOQEs.push(OQELabel);
                let numberOfDisplayOQEs = oqesCollection.length;
                for (let q = 0; q < oqesCollection.length; q++) {
                    if (oqesCollection[q].name.slice(-2) === "_H") {
                        numberOfDisplayOQEs = numberOfDisplayOQEs - 1
                    }
                }
                if (numberOfDisplayOQEs > 1) {
                    for (let k = 1; k < Math.ceil(numberOfDisplayOQEs / 3); k++) {
                        const oqeLine = ["", ""];
                        totalOQEs.push(oqeLine)
                    }
                }
                let line = 0;

                for (let j = 0; j < numberOfDisplayOQEs; j++) {
                    if(oqesCollection[j].oqeType === NORMAL_OQE){  //-1 distinguishes a regular single OQE vs collection oqes 
                        const oqeName = oqesCollection[j].name;
                        if (oqeName.slice(-2) !== "_H") {
                            const oqeSignatureId = oqesCollection[j].id.signatureId;
                            const value = oqesCollection[j].value;
                            
                            const newLine = totalOQEs[line];
                            // @ts-ignore
                            newLine.push({content: oqeName + ": " + value, colSpan: 2});
                            if ((j + 1) % 3 === 0) {
                                line++
                            }
                        }
                    }
                }
                for (let k = 0; k < totalOQEs.length; k++) {
                    const newLine = totalOQEs[k];
                    signatures.push(newLine)
                }
            }

            //filler oqes
            // if (oqesFillers && oqesFillers.length > 0) {
            //     for (let j = 0; j < oqesFillers.length; j++) {
            //         const fillerMatSize = oqesFillers[j].fillerMatSize
            //         const fillerMatType = oqesFillers[j].fillerMatType
            //         const fillerMic = oqesFillers[j].fillerMic
            //         const fillerOQELine = [
            //             "",
            //             "",
            //             { content: "FILLER " + (j + 1) + " :", styles: { halign: 'right' } },
            //             { content: "Material Size: " + fillerMatSize },
            //             { content: "Material Type: " + fillerMatType },
            //             { content: "MIC: " + fillerMic },
            //         ]
            //         signatures.push(fillerOQELine)
            //     }
            // }

            const allPreviousFillers = oqesCollection && oqesCollection.filter((oqe: { collectionName: string; }) => oqe.collectionName === "FILLERS_COLLECTION");

            const collectionsCounter = getFillerCollectionCounts(allPreviousFillers);
        
            collectionsCounter && collectionsCounter.map((collection) => {
        
              const singleFillerCollection = allPreviousFillers.filter((oqe: { id: { counter1: any; }; }) => oqe.id.counter1 === collection);
        
              const prevMIC = singleFillerCollection.filter((oqe: { name: string; }) => oqe.name === "FILLER_MIC");
              const prevMaterialType = singleFillerCollection.filter((oqe: { name: string; }) => oqe.name === "FILLER_MAT_TYPE");
              const prevMatSize = singleFillerCollection.filter((oqe: { name: string; }) => oqe.name === "FILLER_MAT_SIZE");

              const fillerOQELine = [
                "",
                "",
                { content: "FILLER " + (collection) + " :", styles: { halign: 'right' } },
                { content: "MIC: " + prevMIC[0].value },
                { content: "Material Type: " + prevMaterialType[0].value },
                { content: "Material Size: " + prevMatSize[0].value },
              ];
              signatures.push(fillerOQELine)
        
            });

            const allAttachments = oqesCollection && oqesCollection.filter((oqe: { collectionName: string; }) => oqe.collectionName === "ATTACHMENT_COLLECTION");

            let attachmentNumber = 0;
            allAttachments.map((attachment: { displayName: string | { content: string; styles: { halign: string; }; }; }) => {
              
              if(attachmentNumber===0){
                const attachmentsLabel = ["", { content: "ATTACHMENTS:", styles: { halign: 'right' } }];

                attachmentsLabel.push(attachment.displayName);
                signatures.push(attachmentsLabel)
              }
              else{
                const attachmentLine = [
                    "",
                    "",
                    { content: attachment.displayName, styles: { halign: 'left' } },
                ];

                signatures.push(attachmentLine)
              }
              
              attachmentNumber++
            });

            //130 characters across to work with
            // const totalCollectionOQEs = [];
            // if (oqesCollection && oqesCollection.length > 0) {
            //     const OQELabel = ["", { content: "COLLECTION OQES:", styles: { halign: 'right' } }];
            //     totalCollectionOQEs.push(OQELabel);
            //     let numberOfDisplayOQEs = oqesCollection.length;

            //     for (let q = 0; q < oqesCollection.length; q++) {
            //         if (oqesCollection[q].name.slice(-2) === "_H") {
            //             numberOfDisplayOQEs = numberOfDisplayOQEs - 1
            //         }
            //     }
            //     if (numberOfDisplayOQEs > 1) {
            //         for (let k = 1; k < Math.ceil(numberOfDisplayOQEs / 3); k++) {
            //             const oqeLine = ["", ""];
            //             totalCollectionOQEs.push(oqeLine)
            //         }
            //     }
            //     let line = 0;

            //     for (let j = 0; j < numberOfDisplayOQEs; j++) {
            //         if (oqesCollection[j].name.includes("_COLLECTION")) {  //-1 distinguishes a regular single OQE vs collection oqes 
            //             const oqeName = oqesCollection[j].name;

            //             if (oqeName.slice(-2) !== "_H") {
            //                 const oqeSignatureId = oqesCollection[j].id.signatureId;
            //                 const value = oqesCollection[j].value;

            //                 const newLine = totalCollectionOQEs[line];
            //                  // @ts-ignore
            //                 newLine.push({content: oqeName + ": " + value, colSpan: 2});
            //                 if ((j + 1) % 3 === 0) {
            //                     line++
            //                 }
            //             }
            //         }
            //     }
            //     for (let k = 0; k < totalCollectionOQEs.length; k++) {
            //         const newLine = totalCollectionOQEs[k];
            //         signatures.push(newLine)
            //     }
            // }
        }
    }
    return signatures
}