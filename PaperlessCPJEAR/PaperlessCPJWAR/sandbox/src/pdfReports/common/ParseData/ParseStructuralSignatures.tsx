import { SequenceErsDetails } from "../../../model";

export default function parseStructuralSignatures(allSeqERSDetails: SequenceErsDetails[], sequence: string) {

    const matchingERSDetailsSeq = allSeqERSDetails.filter((seqERSDetails: any) => seqERSDetails.xrefSequence === sequence);

    const structuralRoutings = matchingERSDetailsSeq[0].ersDetails?.routings;

    const signatures: any[] = [];
    let signatureCount = 1;

    structuralRoutings && structuralRoutings.forEach(rtg => {

        const operationRouting = rtg.operation;
        const desktoSignatures = rtg.signatures;
        desktoSignatures && desktoSignatures.forEach((sig) => {
            const newLine = [
                { content: signatureCount, styles: { fontStyle: 'bold' } },
                { content: operationRouting, styles: { fontStyle: 'bold' } },
                { content: sig.sigStatus, styles: { fontStyle: 'bold' } },
                { content: sig.additionalInfo, styles: { fontStyle: 'bold' } },//
                { content: sig.badge, styles: { fontStyle: 'bold' } },
                { content: sig.name, styles: { fontStyle: 'bold' } },
                { content: sig.date, styles: { fontStyle: 'bold' } },
            ];
            signatures.push(newLine);
            const desktopOQEs = sig.oqeFieldData;
            //130 characters across to work with
            const totalOQEs = [];
            if (desktopOQEs?.length > 0) {
                const OQELabel = ["", { content: "OQES:", styles: { halign: 'right' } }];
                totalOQEs.push(OQELabel);
                let numberOfDisplayOQEs = desktopOQEs.length;
                if (numberOfDisplayOQEs > 1) {
                    for (let k = 1; k < Math.ceil(numberOfDisplayOQEs / 3); k++) {
                        const oqeLine = ["", ""];
                        totalOQEs.push(oqeLine)
                    }
                }
                let line = 0;

                for (let j = 0; j < numberOfDisplayOQEs; j++) {
                    const oqeName = desktopOQEs[j].labelName;
                    const value = desktopOQEs[j].value;

                    const newLine = totalOQEs[line];
                    // @ts-ignore
                    newLine.push({ content: oqeName + ": " + value, colSpan: 2 });
                    if ((j + 1) % 3 === 0) {
                        line++
                    }
                }
                for (let k = 0; k < totalOQEs.length; k++) {
                    const newLine = totalOQEs[k];
                    signatures.push(newLine)
                }
            }
            signatureCount++;
        })

    })

    return signatures
}