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
    jointNum: string,
    sequence: string,
    er1: string,
    er2: string,
    er3: string,
    er4: string,
    part1: string,
    part2: string,
    vtroot: string,
    mtroot: string,
    ptroot: string,
    fiveXroot: string,
    intermediate: string,
    vtfinal: string,
    mtfinal: string,
    ptfinal: string,
    fiveXfinal: string,
}