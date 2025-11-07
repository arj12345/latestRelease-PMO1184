import {RoutingTypeOqe} from "../../../model";

export default function ParseOqeDefinitions(oqeDefinitionsData: RoutingTypeOqe[]) {
    const oqeDefinitions = [];
    let j = 1;
    let alreadyProcessedOqes: any[] = [];
    for (let i = 0; i < oqeDefinitionsData.length; i++) {
        const newLine = [];
        const oqe = oqeDefinitionsData[i].oqe;
        const oqeDisplayname = oqeDefinitionsData[i].oqeDisplayname;

        if(alreadyProcessedOqes.includes(oqe) || oqeDefinitionsData[i].displayType === "COLLECTION"){
            continue;
        }
   
        newLine.push({
                        content: oqe + ":",
                        colSpan: 0,
                        styles: { fontStyle: 'bold' }
        });

        newLine.push({
            content: oqeDisplayname,
        });

        oqeDefinitions.push(newLine);

        alreadyProcessedOqes.push(oqe)
    }

    return oqeDefinitions
}