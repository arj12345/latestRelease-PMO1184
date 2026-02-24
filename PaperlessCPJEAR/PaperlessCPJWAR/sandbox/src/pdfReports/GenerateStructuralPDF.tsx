import { jsPDF } from "jspdf";
import { applyPlugin } from "jspdf-autotable";
import {
    DocumentProperties,
    ErsDetails,
    RoutingTypeOqe,
    SequenceErsDetails,
    SequenceErsInfo,
    User,
    ViewKey
} from "../model";
import {buildSequenceHeaderInfo, buildXrefOnlyHeaderInfo} from "./common/BuildHeaderInfo";
import { SequenceWeldProcedure } from "../model/ers/Ers";
import addDateAndPageHeader from "./common/AddDateAndPageHeader";
import createCommentsPage from "./common/CreatePages/CreateCommentsPage";
import createStructuralInfoPage from "./common/CreatePages/CreateStructuralInfoPage";
import createWeldProceduresPage from "./common/CreatePages/CreateWeldProceduresPage";
import createStructuralRoutingsSignaturesPage from "./common/CreatePages/CreateStructuralRoutingsSignaturesPage";
import { parseDesktopComments } from "./common/ParseData/ParseComments";
import parseStructuralSignatures from "./common/ParseData/ParseStructuralSignatures";
import parseWeldProcedures from "./common/ParseData/ParseWeldProcedures";

export interface StructuralPdfProps {
    userInfo: User,
    ersDetails: ErsDetails,
    allSeqERSInfo: SequenceErsInfo[],
    allSeqERSDetails: SequenceErsDetails[],
    allSeqWeldProcs: SequenceWeldProcedure[],
    oqeProcessTypeData: RoutingTypeOqe[],
    pmiViews: ViewKey[]
}

function GenerateStructuralPDF(props: StructuralPdfProps) {
    const { userInfo, ersDetails, allSeqERSInfo, allSeqERSDetails,
        allSeqWeldProcs, oqeProcessTypeData, pmiViews } = props;
    const { xref, drawing, hull, jointNum, rev, comments: ersComments } = ersDetails;
    const today = new Date();
    applyPlugin(jsPDF);
    let doc = new jsPDF('portrait');

    const leftMargin = 5;
    const lineHeight = 10;
    const docWidth = doc.internal.pageSize.getWidth();
    const docHeight = doc.internal.pageSize.getHeight();
    const tab = "    ";
    const documentProperties: DocumentProperties = {
        doc: doc,
        leftMargin: leftMargin,
        lineHeight: lineHeight,
        docWidth: docWidth,
        docHeight: docHeight,
        tab: tab
    };
    doc.deletePage(1);

    const baseHeaderFields = { xref, hull, drawing, rev, jointNum };

    const allSequences = [];

    function sortFunction(a: string, b: string) {
        const aInt = parseInt(a);
        const bInt = parseInt(b);

        if (aInt === bInt) {
            return 0
        } else {
            return (aInt > bInt ? -1 : 1)
        }
    }

    for (let i = 0; i < allSeqERSInfo.length; i++) {
        const currentSequence = allSeqERSInfo[i].xrefSequence;
        allSequences.push(currentSequence);
    }

    allSequences.sort(sortFunction);

    for (let j = 0; j < allSequences.length; j++) {
        const currentSequence = allSequences[j].toString();
        const sequenceErsInfo = allSeqERSInfo[j].info;
        const seqHeaderInfo = sequenceErsInfo
            ? buildSequenceHeaderInfo(baseHeaderFields, sequenceErsInfo, currentSequence)
            : buildXrefOnlyHeaderInfo(baseHeaderFields);

        createStructuralInfoPage(documentProperties, seqHeaderInfo, allSeqERSInfo, currentSequence);
        const weldProcedures = parseWeldProcedures(allSeqWeldProcs, currentSequence);
        createWeldProceduresPage(documentProperties, seqHeaderInfo, currentSequence, weldProcedures);
        const signatures = parseStructuralSignatures(allSeqERSDetails, currentSequence);
        createStructuralRoutingsSignaturesPage(documentProperties, seqHeaderInfo, currentSequence, signatures);
    }

    const xrefHeaderInfo = buildXrefOnlyHeaderInfo(baseHeaderFields);
    const comments = parseDesktopComments(ersComments);
    createCommentsPage(documentProperties, xrefHeaderInfo, "0", comments);
    addDateAndPageHeader(documentProperties, today, userInfo);

    const blob = doc.output("blob");
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Mobile_ERS_" + baseHeaderFields.xref + ".pdf";
    link.click();
    URL.revokeObjectURL(url);
}

export default GenerateStructuralPDF