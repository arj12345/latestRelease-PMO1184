import { NORMAL_OQE, WELDINT_OR_FINAL } from "../../../constants/Strings";
import { SequenceErsDetails } from "../../../model";
import { D604DateFormat } from "../../../utils/DateFormatter";

export default function parseStructuralSignatures(sequenceERSDetails: SequenceErsDetails, sequence: string) {

    const structuralRoutings = sequenceERSDetails.ersDetails?.routings;

    const signatures: any[] = [];
    let j = 1;

    structuralRoutings && structuralRoutings.forEach(rtg => {

        const operationRouting = rtg.operation;
        const desktoSignatures = rtg.signatures;

        desktoSignatures && desktoSignatures.forEach(sig => {
            const newLine = [
                { content: j, styles: { fontStyle: 'bold' } },
                { content: operationRouting, styles: { fontStyle: 'bold' } },
                { content: sig.sigStatus, styles: { fontStyle: 'bold' } },
                { content: sig.reasonForKick, styles: { fontStyle: 'bold' } },//
                { content: sig.additionalInfo, styles: { fontStyle: 'bold' } },//
                { content: sig.name, styles: { fontStyle: 'bold' } },
                { content: sig.badge, styles: { fontStyle: 'bold' } },
                { content: sig.date, styles: { fontStyle: 'bold' } },
                { content: sig.date, styles: { fontStyle: 'bold' } }
            ];
            signatures.push(newLine);
        })

    })


    return signatures
}