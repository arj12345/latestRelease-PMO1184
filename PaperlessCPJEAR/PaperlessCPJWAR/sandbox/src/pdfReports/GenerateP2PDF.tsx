import {jsPDF} from "jspdf";
import parseAllComments from "./common/ParseData/ParseComments"
import parseWeldProcedures from "./common/ParseData/ParseWeldProcedures"
import createCommentsPage from "./common/CreatePages/CreateCommentsPage"
import createP2InfoPage from "./common/CreatePages/CreateP2InfoPage"
import createWeldProceduresPage from "./common/CreatePages/CreateWeldProceduresPage"
import createRoutingsSignaturesPage from "./common/CreatePages/CreateRoutingsSignaturesPage"
import addDateAndPageHeader from "./common/AddDateAndPageHeader"
import createAttachmentsPage from './common/CreatePages/CreateAttachmentsPage'
import parseSignatures from "./common/ParseData/ParseSignatures"
import {buildSequenceHeaderInfo, buildXrefOnlyHeaderInfo} from "./common/BuildHeaderInfo"
import {
    ErsDetails, HeaderInfo,
    RoutingsSummary,
    RoutingTypeOqe,
    SequenceErsInfo,
    SignatureWithOQESAndFiller,
    User,
    ViewKey
} from "../model";
import parseAttachments from "./common/ParseData/ParseAttachments";
import appendAttachmentPDFS from "./common/AppendAttachmentPDFs";
import {SequenceWeldProcedure} from "../model/ers/Ers";
import {AttachmentMetaData, GatherAllData} from "../model/internal/Miscellaneous";
import {DocumentProperties} from "../model";
import {applyPlugin} from "jspdf-autotable";

export interface P2PdfProps {
    userInfo: User,
    ersDetails: ErsDetails,
    cpjGatherAllData: GatherAllData,
    allCPJSignatures: SignatureWithOQESAndFiller[],
    allCPJRoutingsSummary: RoutingsSummary[],
    allSeqERSInfo: SequenceErsInfo[],
    allSeqWeldProcs: SequenceWeldProcedure[],
    oqeProcessTypeData: RoutingTypeOqe[],
    allAttachments: AttachmentMetaData[],
    pmiViews: ViewKey[]
}

function GenerateP2PDF(props: P2PdfProps) {
    const {userInfo, ersDetails, cpjGatherAllData, allCPJSignatures, allCPJRoutingsSummary, allSeqERSInfo,
           allSeqWeldProcs, oqeProcessTypeData, allAttachments, pmiViews} = props;
    const {xref, drawing, hull, jointNum, rev, comments: ersComments} = ersDetails;
    const today = new Date();
    const rawCPJComments = cpjGatherAllData.comments;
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
        allSequences.push(currentSequence/*parseInt(currentSequence, 10)*/);
    }

    allSequences.sort(sortFunction);

    for (let j = 0; j < allSequences.length; j++) {
        const currentSequence = allSequences[j].toString();
        const sequenceErsInfo = allSeqERSInfo[j].info;
        const seqHeaderInfo = sequenceErsInfo
            ? buildSequenceHeaderInfo(baseHeaderFields, sequenceErsInfo, currentSequence)
            : buildXrefOnlyHeaderInfo(baseHeaderFields);
        if (sequenceErsInfo) {
            createP2InfoPage(documentProperties, seqHeaderInfo, sequenceErsInfo, currentSequence);
        }
        const weldProcedures = parseWeldProcedures(allSeqWeldProcs, currentSequence);
        createWeldProceduresPage(documentProperties, seqHeaderInfo, currentSequence, weldProcedures);
        const signatures = parseSignatures(allCPJSignatures, currentSequence);
        createRoutingsSignaturesPage(documentProperties, seqHeaderInfo, currentSequence, signatures);
    }

    const xrefHeaderInfo = buildXrefOnlyHeaderInfo(baseHeaderFields);
    const attachments = parseAttachments(allAttachments);
    createAttachmentsPage(documentProperties, xrefHeaderInfo, attachments);
    const comments = parseAllComments(ersComments, rawCPJComments);
    createCommentsPage(documentProperties, xrefHeaderInfo, "0", comments);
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

    const blob = doc.output("blob");
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Mobile_ERS_" + baseHeaderFields.xref + ".pdf";
    link.click();
    URL.revokeObjectURL(url);
}

export default GenerateP2PDF