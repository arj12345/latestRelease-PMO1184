import { jsPDF } from "jspdf";
import parseAllComments, { parseDesktopComments } from "./common/ParseData/ParseComments"
import parseRoutingsSummary from "./common/ParseData/ParseRoutingsSummary"
import parseSignatures from "./common/ParseData/ParseSignatures"
import parseWeldProcedures from "./common/ParseData/ParseWeldProcedures"
import createCommentsPage from "./common/CreatePages/CreateCommentsPage"
import createP2InfoPage from "./common/CreatePages/CreateP2InfoPage"
import createRoutingsSummaryPage from "./common/CreatePages/CreateRoutingsSummaryPage"
import createRoutingsSignaturesPage from "./common/CreatePages/CreateRoutingsSignaturesPage"
import createWeldProceduresPage from "./common/CreatePages/CreateWeldProceduresPage"
import CreatePMIViewsPage from "./common/CreatePages/CreatePMIViewsPage"
import addDateAndPageHeader from "./common/AddDateAndPageHeader"
import parseOqeDefinitions from "./common/ParseData/ParseOqeDefinitions"
import createOQEsDefinitionPage from './common/CreatePages/CreateOQEsDefinitionPage'
import createAttachmentsPage from './common/CreatePages/CreateAttachmentsPage'
import {
    ErsDetails, HeaderInfo,
    RoutingsSummary,
    RoutingTypeOqe,
    SequenceErsDetails,
    SequenceErsInfo,
    SignatureWithOQESAndFiller,
    User,
    ViewKey
} from "../model";
import parseAttachments from "./common/ParseData/ParseAttachments";
import appendAttachmentPDFS from "./common/AppendAttachmentPDFs";
import { SequenceWeldProcedure } from "../model/ers/Ers";
import { AttachmentMetaData, GatherAllData } from "../model/internal/Miscellaneous";
import { DocumentProperties } from "../model";
import { applyPlugin } from "jspdf-autotable";
import createStructuralInfoPage from "./common/CreatePages/CreateStructuralInfoPage";
import parseStructuralSignatures from "./common/ParseData/ParseStructuralSignatures";

export interface StructuralPdfProps {
    userInfo: User,
    ersDetails: ErsDetails,
    // cpjGatherAllData: GatherAllData,
    // allCPJSignatures: SignatureWithOQESAndFiller[],
    // allCPJRoutingsSummary: RoutingsSummary[],
    allSeqERSInfo: SequenceErsInfo[],
    allSeqERSDetails: SequenceErsDetails[],
    allSeqWeldProcs: SequenceWeldProcedure[],
    oqeProcessTypeData: RoutingTypeOqe[],
    // allAttachments: AttachmentMetaData[],
    pmiViews: ViewKey[]
}

const getStructuralRoutingsSummary = (sequenceERSDetails: SequenceErsDetails, sequence: string) => {
    // parse routings 
    // debugger
    const structuralRoutings = sequenceERSDetails.ersDetails?.routings;

    const routings: string[][] = [];

    structuralRoutings && structuralRoutings.forEach(rtg => {
        const newLine = [
            rtg.operation,
            rtg.status,
            "N"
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
        allSequences.push(currentSequence/*parseInt(currentSequence, 10)*/);
    }

    allSequences.sort(sortFunction);


    for (let j = 0; j < allSequences.length; j++) {
        const currentSequence = allSequences[j].toString();
        const sequenceErsInfo = allSeqERSInfo[j].info;
        const sequenceErsDetails = allSeqERSDetails[j]
        if (sequenceErsInfo) {
            createStructuralInfoPage(documentProperties, headerInfo, sequenceErsInfo, currentSequence);
        }
        const weldProcedures = parseWeldProcedures(allSeqWeldProcs, currentSequence);
        CreatePMIViewsPage(documentProperties, headerInfo, currentSequence, pmiViews);
        createWeldProceduresPage(documentProperties, headerInfo, currentSequence, weldProcedures);
        const routingSummary = getStructuralRoutingsSummary(sequenceErsDetails, currentSequence);
        createRoutingsSummaryPage(documentProperties, headerInfo, currentSequence, routingSummary);
        debugger
        const signatures = parseStructuralSignatures(sequenceErsDetails, currentSequence);
        createRoutingsSignaturesPage(documentProperties, headerInfo, currentSequence, signatures);
    }

    const comments = parseDesktopComments(ersComments);
    createCommentsPage(documentProperties, headerInfo, "0", comments);
    const oqeDefinitionsData = parseOqeDefinitions(oqeProcessTypeData);
    createOQEsDefinitionPage(documentProperties, headerInfo, oqeDefinitionsData);
    addDateAndPageHeader(documentProperties, today, userInfo);

    //NOTE: Disabling the below code that appends the contents of attachments to the output PDF.
    //This is because of heap overflow errors when retrieving attachments with web service. This
    //appears to be related to trying to use JSON to pass large files by stringifying their contents.
    //This can probably be fixed this by using a better transfer protocol for the attachment files,
    //but for now we're going to disable the feature.

    // appendAttachmentPDFS(doc, allAttachments, xref).then(
    //     pdfBlob => {
    //         console.log("PDF generated successfully")
    //         window.open(URL.createObjectURL(pdfBlob));  // will open a new tab
    //     },
    //     reason => {
    //         console.log("PDF generation failed")
    //     }
    // );

    //doc.output("dataurlnewwindow", {filename: xref + "_report.pdf"});
    const blob = doc.output("blob");
    window.open(URL.createObjectURL(blob));
}

export default GenerateStructuralPDF
