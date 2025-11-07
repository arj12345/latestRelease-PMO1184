import { jsPDF } from "jspdf";
import { applyPlugin } from "jspdf-autotable";
import {
    DocumentProperties,
    ErsDetails, HeaderInfo,
    RoutingTypeOqe,
    SequenceErsDetails,
    SequenceErsInfo,
    User,
    ViewKey
} from "../model";
import { SequenceWeldProcedure } from "../model/ers/Ers";
import addDateAndPageHeader from "./common/AddDateAndPageHeader";
import createCommentsPage from "./common/CreatePages/CreateCommentsPage";
import createOQEsDefinitionPage from './common/CreatePages/CreateOQEsDefinitionPage';
import CreatePMIViewsPage from "./common/CreatePages/CreatePMIViewsPage";
import createRoutingsSignaturesPage from "./common/CreatePages/CreateRoutingsSignaturesPage";
import createRoutingsSummaryPage from "./common/CreatePages/CreateRoutingsSummaryPage";
import createStructuralInfoPage from "./common/CreatePages/CreateStructuralInfoPage";
import createWeldProceduresPage from "./common/CreatePages/CreateWeldProceduresPage";
import { parseDesktopComments } from "./common/ParseData/ParseComments";
import parseOqeDefinitions from "./common/ParseData/ParseOqeDefinitions";
import parseStructuralSignatures from "./common/ParseData/ParseStructuralSignatures";
import parseWeldProcedures from "./common/ParseData/ParseWeldProcedures";
import createStructuralRoutingsPage from "./common/CreatePages/CreateStructuralRoutingsPage";
import createStructuralRoutingsSignaturesPage from "./common/CreatePages/CreateStructuralRoutingsSignaturesPage";

export interface StructuralPdfProps {
    userInfo: User,
    ersDetails: ErsDetails,
    allSeqERSInfo: SequenceErsInfo[],
    allSeqERSDetails: SequenceErsDetails[],
    allSeqWeldProcs: SequenceWeldProcedure[],
    oqeProcessTypeData: RoutingTypeOqe[],
    pmiViews: ViewKey[]
}

const getStructuralRoutingsSummary = (allSeqERSDetails: SequenceErsDetails[], sequence: string) => {

    const matchingERSDetailsSeq = allSeqERSDetails.filter(seqERSDetails => seqERSDetails.xrefSequence === sequence)
    const structuralRoutings = matchingERSDetailsSeq[0].ersDetails?.routings

    const routings: string[][] = [];

    structuralRoutings && structuralRoutings.forEach(rtg => {
        const newLine = [
            rtg.operation,
            rtg.status,
            ""
        ];
        routings.push(newLine);
    })

    return routings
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

    const headerInfo: HeaderInfo = {
        xref: xref,
        hull: hull,
        drawing: drawing,
        rev: rev,
        jointNum: jointNum
    };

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

        createStructuralInfoPage(documentProperties, headerInfo, allSeqERSInfo, currentSequence);
        const weldProcedures = parseWeldProcedures(allSeqWeldProcs, currentSequence);
        CreatePMIViewsPage(documentProperties, headerInfo, currentSequence, pmiViews);
        createWeldProceduresPage(documentProperties, headerInfo, currentSequence, weldProcedures);
        const routingSummary = getStructuralRoutingsSummary(allSeqERSDetails, currentSequence);
        createStructuralRoutingsPage(documentProperties, headerInfo, currentSequence, routingSummary);
        const signatures = parseStructuralSignatures(allSeqERSDetails, currentSequence);
        createStructuralRoutingsSignaturesPage(documentProperties, headerInfo, currentSequence, signatures);
    }

    const comments = parseDesktopComments(ersComments);
    createCommentsPage(documentProperties, headerInfo, "0", comments);
    const oqeDefinitionsData = parseOqeDefinitions(oqeProcessTypeData);
    createOQEsDefinitionPage(documentProperties, headerInfo, oqeDefinitionsData);
    addDateAndPageHeader(documentProperties, today, userInfo);

    //doc.output("dataurlnewwindow", {filename: xref + "_report.pdf"});
    const blob = doc.output("blob");
    window.open(URL.createObjectURL(blob));
}

export default GenerateStructuralPDF
