import jsPDF from "jspdf";
import {applyPlugin} from "jspdf-autotable";
import parseAllComments from "./common/ParseData/ParseComments"
import parseRoutingsSummary from "./common/ParseData/ParseRoutingsSummary"
import parseSignatures from "./common/ParseData/ParseSignatures"
import parseWeldProcedures from "./common/ParseData/ParseWeldProcedures"
import createCommentsPage from "./common/CreatePages/CreateCommentsPage"
import createRoutingsSummaryPage from "./common/CreatePages/CreateRoutingsSummaryPage"
import createRoutingsSignaturesPage from "./common/CreatePages/CreateRoutingsSignaturesPage"
import createWeldProceduresPage from "./common/CreatePages/CreateWeldProceduresPage"
import addDateAndPageHeader from "./common/AddDateAndPageHeader"
import createLeadInfoPage from "./common/CreatePages/CreateLeadInfoPage"
import parseOqeDefinitions from "./common/ParseData/ParseOqeDefinitions"
import createOQEsDefinitionPage from './common/CreatePages/CreateOQEsDefinitionPage'
import parseAttachments from "./common/ParseData/ParseAttachments"
import createAttachmentsPage from './common/CreatePages/CreateAttachmentsPage'
import CreatePMIViewsPage from "./common/CreatePages/CreatePMIViewsPage"
import appendAttachmentPDFS from './common/AppendAttachmentPDFs'
import {
    ErsDetails,
    RoutingsSummary,
    RoutingTypeOqe,
    SequenceErsInfo,
    SequenceLeadInstallRequirementsData,
    SignatureWithOQESAndFiller, User,
    ViewKey
} from "../model";
import {AttachmentMetaData, GatherAllData} from "../model/internal/Miscellaneous";
import {SequenceWeldProcedure} from "../model/ers/Ers";

export interface LeadPdfProps {
    userInfo: User,
    ersDetails: ErsDetails,
    cpjGatherAllData: GatherAllData,
    allCPJSignatures: SignatureWithOQESAndFiller[],
    allCPJRoutingsSummary: RoutingsSummary[],
    allSeqERSInfo: SequenceErsInfo[],
    allSeqWeldProcs: SequenceWeldProcedure[],
    allSeqBayData: SequenceLeadInstallRequirementsData[],
    oqeProcessTypeData: RoutingTypeOqe[],
    allAttachments: AttachmentMetaData[],
    pmiViews: ViewKey[]
}

function GenerateLeadPDF(props: LeadPdfProps) {
    const {userInfo, ersDetails, cpjGatherAllData, allCPJSignatures, allCPJRoutingsSummary, allSeqERSInfo,
           allSeqWeldProcs, allSeqBayData, oqeProcessTypeData, allAttachments, pmiViews} = props;
    const {xref, drawing, hull, jointNum, rev, comments: ersComments} = ersDetails;
    const today = new Date();
    const rawCPJComments = cpjGatherAllData.comments;

    applyPlugin(jsPDF);
    // noinspection JSPotentiallyInvalidConstructorUsage
    let doc = new jsPDF('portrait');

    const leftMargin = 5;
    const lineHeight = 10;
    const docWidth = doc.internal.pageSize.getWidth();
    const docHeight = doc.internal.pageSize.getHeight();
    const tab = "    ";
    const documentProperties = {
        doc: doc,
        leftMargin: leftMargin,
        lineHeight: lineHeight,
        docWidth: docWidth,
        docHeight: docHeight,
        tab: tab
    };
    doc.deletePage(1);

    const headerInfo = {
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
        allSequences.push(currentSequence/*parseInt(currentSequence, 10)*/)
    }

    allSequences.sort(sortFunction);

    for (let j = 0; j < allSequences.length; j++) {
        const currentSequence = allSequences[j].toString();
        const sequenceErsInfo = allSeqERSInfo[j].info;

        let bayDesignReqs;
        if (allSeqBayData) {
            for (let k = 0; k < allSeqBayData.length; k++) {
                if (allSeqBayData[k].xrefSequence === currentSequence) {
                    bayDesignReqs = allSeqBayData[k].bayData?.leadInstallReq;
                    break
                }
            }
        }

        if (sequenceErsInfo && bayDesignReqs) {
            createLeadInfoPage(documentProperties, headerInfo, sequenceErsInfo, bayDesignReqs, currentSequence);
        }
        const weldProcedures = parseWeldProcedures(allSeqWeldProcs, currentSequence);
        createWeldProceduresPage(documentProperties, headerInfo, currentSequence, weldProcedures);
        CreatePMIViewsPage(documentProperties, headerInfo, currentSequence, pmiViews);
        const routingSummary = parseRoutingsSummary(allCPJRoutingsSummary, currentSequence);
        createRoutingsSummaryPage(documentProperties, headerInfo, currentSequence, routingSummary);
        const signatures = parseSignatures(allCPJSignatures, currentSequence);
        createRoutingsSignaturesPage(documentProperties, headerInfo, currentSequence, signatures);
    }
    const attachments = parseAttachments(allAttachments);
    createAttachmentsPage(documentProperties, headerInfo, attachments);
    const comments = parseAllComments(ersComments, rawCPJComments);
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

export default GenerateLeadPDF