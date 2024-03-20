import {jsPDFDocument} from "jspdf-autotable";

export interface DocumentProperties {
    doc: jsPDFDocument,
    leftMargin: number,
    lineHeight: number,
    docWidth: number,
    docHeight: number,
    tab: string
}

export interface HeaderInfo {
    xref: string,
    hull: string,
    drawing: string,
    rev: string,
    jointNum: string
}