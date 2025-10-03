import { AlertDialogProps } from "@d604/origin-ui";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DEFAULT_ERROR_ALERT_MESSAGE, DEFAULT_ERROR_ALERT_TITLE, PROCESS_TYPES } from "../../constants/Strings";
import {
  ErsDetails
} from "../../model";
import { getXREFsSignData, loadAllPagesForFlexHoseReport, searchXREFsByHullandSystemType, setAlertDialogProps } from "../../redux/actions";
import { Options } from "../../redux/common";
import {
  getAllXREFsByHullSystemTypeLeadTrade,
  selectMyInfo,
  selectXREFsSignDataRequest
} from "../../redux/selectors";
import { DispatchType, RootState } from "../../redux/store";
import { ThisMayTakeFewMinutes } from "../../utils/ThisMayTakeFewMinutes";
import getProcessType from "../../utils/ers";

import { saveAs } from 'file-saver'; // Or include it via a script tag
import { EBDTW_EJB_BASE } from "../../constants/Urls";
import { SystemTypeAndLeadTradeSearchResults } from "../../model/ers/ErsSearch";
import { isFlexHose } from "../../utils/processTypeChecks";
import { sortFlexHoseReportFunction } from "./flexhoseUtils";


interface FlexHoseReportProps {
  ersDetails: ErsDetails
  flexReport: boolean
  isStructural: boolean
  setFlexReport: (isOpen: boolean) => void
  hullSerial: string
}

export function FlexHoseReport({ flexReport, ersDetails, isStructural, setFlexReport, hullSerial }: FlexHoseReportProps) {

  const dispatch: DispatchType = useDispatch();
  const { xref, sequence } = ersDetails;
  const cancelTokenSource = axios.CancelToken.source();
  const processType = getProcessType(ersDetails);
  const [numberOfPagesByHull, setNumberOfPagesByHull] = useState(0);
  const [shouldGenerateReport, setShouldGenerateReport] = useState(false);
  const [pagesLoaded, setPagesLoaded] = useState(false);

  const userInfo = useSelector((state: RootState) => selectMyInfo(state)).data;

  const flexHoseSearchResults = useSelector((state: RootState) => getAllXREFsByHullSystemTypeLeadTrade(state, numberOfPagesByHull, hullSerial, "F"));
  const paperlessSignatures = useSelector((state: RootState) => selectXREFsSignDataRequest(state, PROCESS_TYPES.FLEXHOSE, hullSerial));
  const installSignatures = useSelector((state: RootState) => selectXREFsSignDataRequest(state, PROCESS_TYPES.FLEXHOSEI, hullSerial));

  //Columbia hullCode BJ.  should have about 700 Build + 700 Install XREFs.  3000 total XREFs including bad ones?

  const ExcelJS = require('exceljs');

  const hasAllFlexHoseDataLoaded = useCallback(() => {

    let allDataLoaded = !(paperlessSignatures?.isFetching.valueOf() ?? true) &&
      !(installSignatures?.isFetching.valueOf() ?? true)
    flexHoseSearchResults.forEach((searchResult: SystemTypeAndLeadTradeSearchResults) => {
      allDataLoaded = allDataLoaded && (searchResult.isLoading === false);
      // allDataLoaded = allDataLoaded && (searchResult.isLoading === false || !searchResult.isLoading);
    });

    return allDataLoaded;
  }, [flexHoseSearchResults, paperlessSignatures, installSignatures]);


  function getArrayMergedAndSorted(flexHoseSearchResults: SystemTypeAndLeadTradeSearchResults[]) {

    const allXREFsByHullSystemType: SystemTypeAndLeadTradeSearchResults[] = [];

    let mergedArray: any[] = []
    let totalResults = "";
    let totalPages = "";
    let isLoading = false

    flexHoseSearchResults.map((record: any) => {
      const dataList = record?.xrefDataList || [];

      mergedArray = [...mergedArray, ...dataList]

      totalResults = record.totalResults.toString() || "";
      totalPages = record.totalPages.toString() || "";
      isLoading = record.isFetching

    })

    //Sort the mergedArray here
    mergedArray.sort(sortFlexHoseReportFunction);
    // mergedArray.sort((a, b) => a.sec_id.localeCompare(b.sec_id));
    // mergedArray.sort((a, b) => a.lt.localeCompare(b.lt));

    const oneRecordSet: SystemTypeAndLeadTradeSearchResults = {
      totalResults: totalResults,
      totalPages: totalPages,
      xrefDataList: mergedArray,
      isLoading: isLoading
    }
    allXREFsByHullSystemType.push(oneRecordSet);

    return allXREFsByHullSystemType;
  }

  function getCurrentTimestampYYMMDDHHMM() {
    const now = new Date();

    const fullYear = now.getFullYear();
    const year = String(now.getFullYear()).substring(2, 4);
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed, so add 1
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    return `${year}${month}${day}${hours}${minutes}`;
  }

  function getBuildReviewSign(xref: string, paperlessSignatures: any) {

    let targetRecord = "Zero Paperless Signatures Found.";
    for (let i = 0; i < paperlessSignatures?.length; i++) {
      const srec = paperlessSignatures[i].signature;

      if (srec.xrefId === xref && srec.signType === "S" && srec.kicked !== "K" && srec.routingType === "QA NQC REVIEW") { //Check and filter on routingType and Sign and not kicked?  NON WELD INSPEC first then NON WELD?
        targetRecord = paperlessSignatures[i]
      }
    }

    return targetRecord
  }

  function getPaperlessXREFSignature(xref: string, paperlessSignatures: any) {

    let targetRecord = "Zero Paperless Signatures Found.";
    let nonWeldInspectionRecord;
    let nonWeldRecord;
    for (let i = 0; i < paperlessSignatures?.length; i++) {
      const srec = paperlessSignatures[i].signature;

      if (srec.xrefId === xref && srec.signType === "S" && srec.kicked !== "K" && srec.routingType === "NON WELD INSPECTION") { //Check and filter on routingType and Sign and not kicked?  NON WELD INSPEC first then NON WELD?
        nonWeldInspectionRecord = paperlessSignatures[i]
      }
      else if (srec.xrefId === xref && srec.signType === "S" && srec.kicked !== "K" && srec.routingType === "NONWELD") { //Check and filter on routingType and Sign and not kicked?  NON WELD INSPEC first then NON WELD?
        nonWeldRecord = paperlessSignatures[i]
      }

    }

    if (nonWeldInspectionRecord) {
      targetRecord = nonWeldInspectionRecord
    }
    else if (nonWeldRecord) {
      targetRecord = nonWeldRecord
    }

    return targetRecord
  }

  function getInstallXREF(xref: string, secondaryID: string, xrefDataList: any) {

    for (let i = 0; i < xrefDataList.length; i++) {
      if (xrefDataList[i].sec_id === secondaryID && (xrefDataList[i].lt === "243")) {
        return xrefDataList[i].xref
      }
    }

    return "";
  }


  function addFlexHoseRow(worksheet: any, startIndex: number,
    itemNumber: string,
    extraNotes: string,
    fabValue: string,
    installValue: string,
    paperLessRecord: any,
    paperLessInstallRecord: any,
    buildReviewSign: any,
    installXREFRecord: boolean,
    xref: any
  ) {

    const endIndex = startIndex + 3;

    let criticality  //Second Column in Report, always blank to be filled in later.
    let L1Value = ""
    let L2Value = ""
    let inspHydroQTR = ""
    let inspHydroYear = ""
    let lablePlateInstallQTR = ""
    let lablePlateInstallYear = ""
    let mfrL1DateQTR = ""
    let mfrL1DateYear = ""
    let mfrL2DateQTR = ""
    let mfrL2DateYear = ""
    let installerInitials
    let installerBadge
    let installQTRValue = ""  //This comes from InstallXREF OQE sign only
    let installYRValue = ""  //This comes from InstallXREF OQE sign only

    let reducedPressureNote
    let buildXREFLeadTrade = xref?.lt;

    let inspNotesAndRemarks = ""

    let vendorHose = "" //This only applies to Install records, defaults to N/A but can be changed by superuser to YES

    if (installXREFRecord) {
      //True then set fabValue to be blank
      fabValue = ""
    }

    if (paperLessRecord === "Zero Paperless Signatures Found.") {
      criticality = ""
    }
    else {
      // criticality = fabValue
      inspNotesAndRemarks = paperLessRecord?.signature?.comments ? paperLessRecord?.signature?.comments : ""

      extraNotes = extraNotes + ` Mobile sign has started. ` + inspNotesAndRemarks

      if (paperLessRecord?.signature?.routingType === "NON WELD INSPECTION") {
        installerInitials = paperLessRecord?.signature?.username
      }

      if (buildReviewSign?.signature) {
        installerBadge = buildReviewSign?.signature?.badge
      }

      const oqesCollection = paperLessRecord?.oqesCollection

      L1Value = oqesCollection.filter((oqe: any) => oqe?.name === "FL1")[0]?.value
      L2Value = oqesCollection.filter((oqe: any) => oqe?.name === "FL2")[0]?.value
      inspHydroQTR = oqesCollection.filter((oqe: any) => oqe?.name === "INSPECT_HYDRO-QTR")[0]?.value
      inspHydroQTR = inspHydroQTR ? inspHydroQTR : "";
      inspHydroYear = oqesCollection.filter((oqe: any) => oqe?.name === "INSPECT_HYDRO-YR")[0]?.value
      inspHydroYear = inspHydroYear ? inspHydroYear : "";
      lablePlateInstallQTR = oqesCollection.filter((oqe: any) => oqe?.name === "LABEL_PLATE_INSTALL-QTR")[0]?.value
      lablePlateInstallQTR = lablePlateInstallQTR ? lablePlateInstallQTR : "";
      lablePlateInstallYear = oqesCollection.filter((oqe: any) => oqe?.name === "LABEL_PLATE_INSTALL-YR")[0]?.value
      lablePlateInstallYear = lablePlateInstallYear ? lablePlateInstallYear : "";
      mfrL1DateQTR = oqesCollection.filter((oqe: any) => oqe?.name === "MFR_DATE_QTR-L1")[0]?.value
      mfrL1DateYear = oqesCollection.filter((oqe: any) => oqe?.name === "MFR_DATE_YR-L1")[0]?.value
      mfrL2DateQTR = oqesCollection.filter((oqe: any) => oqe?.name === "MFR_DATE_QTR-L2")[0]?.value
      mfrL2DateYear = oqesCollection.filter((oqe: any) => oqe?.name === "MFR_DATE_YR-L2")[0]?.value
      reducedPressureNote = oqesCollection.filter((oqe: any) => oqe?.name === "REDUCED_PRESSURE_NOTE")[0]?.value
    }

    if (!paperLessInstallRecord || paperLessInstallRecord === "Zero Paperless Signatures Found.") {
      //No Paperless Install Signature found
    }
    else {
      inspNotesAndRemarks = paperLessRecord?.signature?.comments ? paperLessRecord?.signature?.comments : ""

      extraNotes = extraNotes + ` Mobile sign has started. ` + inspNotesAndRemarks

      const oqesCollection = paperLessInstallRecord?.oqesCollection

      installQTRValue = oqesCollection.filter((oqe: any) => oqe?.name === "INSTALL_DATE_QTR")[0]?.value
      installYRValue = oqesCollection.filter((oqe: any) => oqe?.name === "INSTALL_DATE_YR")[0]?.value

      L1Value = oqesCollection.filter((oqe: any) => oqe?.name === "FL1")[0]?.value
      L2Value = oqesCollection.filter((oqe: any) => oqe?.name === "FL2")[0]?.value
      inspHydroQTR = oqesCollection.filter((oqe: any) => oqe?.name === "INSPECT_HYDRO-QTR")[0]?.value
      inspHydroQTR = inspHydroQTR ? inspHydroQTR : "";
      inspHydroYear = oqesCollection.filter((oqe: any) => oqe?.name === "INSPECT_HYDRO-YR")[0]?.value
      inspHydroYear = inspHydroYear ? inspHydroYear : "";
      lablePlateInstallQTR = oqesCollection.filter((oqe: any) => oqe?.name === "LABEL_PLATE_INSTALL-QTR")[0]?.value
      lablePlateInstallQTR = lablePlateInstallQTR ? lablePlateInstallQTR : "";
      lablePlateInstallYear = oqesCollection.filter((oqe: any) => oqe?.name === "LABEL_PLATE_INSTALL-YR")[0]?.value
      lablePlateInstallYear = lablePlateInstallYear ? lablePlateInstallYear : "";
      mfrL1DateQTR = oqesCollection.filter((oqe: any) => oqe?.name === "MFR_DATE_QTR-L1")[0]?.value
      mfrL1DateYear = oqesCollection.filter((oqe: any) => oqe?.name === "MFR_DATE_YR-L1")[0]?.value
      mfrL2DateQTR = oqesCollection.filter((oqe: any) => oqe?.name === "MFR_DATE_QTR-L2")[0]?.value
      mfrL2DateYear = oqesCollection.filter((oqe: any) => oqe?.name === "MFR_DATE_YR-L2")[0]?.value

      vendorHose = oqesCollection.filter((oqe: any) => oqe?.name === "VENDOR_HOSE")[0]?.value

    }

    const hyroTestValue = `${inspHydroQTR}Q${inspHydroYear}`
    const labelPlateValue = `${lablePlateInstallQTR}Q${lablePlateInstallYear}`
    const mfrL1DateValue = `${mfrL1DateQTR}Q${mfrL1DateYear}`
    const mfrL2DateValue = `${mfrL2DateQTR}Q${mfrL2DateYear}`

    const installDateValue = `${installQTRValue}Q${installYRValue}`

    extraNotes = extraNotes + ` ${xref?.nextjob} ${xref?.workorder} Vendor Hose: ${vendorHose}`

    if (vendorHose === "YES") {
      inspNotesAndRemarks = "Vendor Built Hose " + inspNotesAndRemarks
    }
    if (vendorHose === "N/A") {
      inspNotesAndRemarks = "EB Built Hose " + inspNotesAndRemarks
    }

    // Add data rows 
    worksheet.addRow({
      itemNo: itemNumber,
      criticality: criticality,
      hydroTest: hyroTestValue,
      labelPlate: labelPlateValue,
      instDate: installDateValue,
      inspNotesRemarks: inspNotesAndRemarks,
      reducedPressure: reducedPressureNote,
      buildXREFLeadTrade: buildXREFLeadTrade,
      miscNotes: extraNotes
    });
    worksheet.mergeCells(`A${startIndex}:A${endIndex}`);
    worksheet.getCell(`A${startIndex}`).alignment = { vertical: 'middle', horizontal: 'center' };
    worksheet.mergeCells(`B${startIndex}:B${endIndex}`);
    worksheet.getCell(`B${startIndex}`).alignment = { vertical: 'middle', horizontal: 'center' };
    worksheet.mergeCells(`U${startIndex}:U${endIndex}`);
    worksheet.getCell(`U${startIndex}`).alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };


    worksheet.getCell(`P${startIndex}`).fill = {  //Inspection Hydro Test QTR/YR
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFFFF00' } // Yellow background
    };

    worksheet.getCell(`Q${startIndex}`).fill = {  //Label Plate QTR/YR
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFFFF00' } // Yellow background
    };

    worksheet.getCell(`S${startIndex}`).fill = {  //Install QTR/YR from Install XREF only
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFE5CC00' } // orange background
    };

    worksheet.getCell(`O${startIndex}`).value = "L1";
    worksheet.getCell(`O${startIndex + 1}`).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFFFF00' } // Green background
    };
    // worksheet.getCell(`C${startIndex + 1}`).value = "9.38";
    worksheet.getCell(`O${startIndex + 1}`).value = L1Value
    worksheet.getCell(`O${startIndex + 2}`).value = "L2";
    worksheet.getCell(`O${startIndex + 3}`).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFFFF00' } // Yellow background
    };
    worksheet.getCell(`O${startIndex + 3}`).value = L2Value;

    //F Column, MFR DATA QTR/YEAR
    worksheet.getCell(`R${startIndex}`).value = "L1";
    worksheet.getCell(`R${startIndex + 1}`).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFFFF00' } // Yellow background
    };
    worksheet.getCell(`R${startIndex + 1}`).value = mfrL1DateValue;
    worksheet.getCell(`R${startIndex + 2}`).value = "L2";
    worksheet.getCell(`R${startIndex + 3}`).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFFFF00' } // Yellow background
    };
    worksheet.getCell(`R${startIndex + 3}`).value = mfrL2DateValue;

    //H Column, REQD REPL DATE
    worksheet.getCell(`T${startIndex}`).value = "L1";
    worksheet.getCell(`T${startIndex + 1}`).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFFFF00' } // Yellow background
    };
    // worksheet.getCell(`H${startIndex + 1}`).value = "";  //Reqd replacement date L1
    worksheet.getCell(`T${startIndex + 2}`).value = "L2";
    worksheet.getCell(`T${startIndex + 3}`).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFFFF00' } // Yellow background
    };
    // worksheet.getCell(`H${startIndex + 3}`).value = "";   //Reqd replacement date L2

    worksheet.getCell(`V${startIndex}`).value = "INITIALS";
    worksheet.getCell(`V${startIndex + 1}`).value = installerInitials?.substring(0, 2).toUpperCase();
    worksheet.getCell(`V${startIndex + 2}`).value = "BADGE";
    worksheet.getCell(`V${startIndex + 3}`).value = installerBadge;

    worksheet.getCell(`X${startIndex}`).value = "FAB";
    // worksheet.getCell(`L${startIndex + 1}`).value = fabValue;
    // Set a cell value to include a hyperlink
    if (fabValue) {
      worksheet.getCell(`X${startIndex + 1}`).value = {
        text: fabValue,
        hyperlink: `${EBDTW_EJB_BASE}/Mobile_ERS/${fabValue}/`
      }
    }
    // Optional: Style the cell to visually indicate it's a hyperlink
    worksheet.getCell(`X${startIndex + 1}`).font = {
      color: { argb: 'FF0000FF' }, // Blue color
      underline: true
    };


    worksheet.getCell(`X${startIndex + 2}`).value = "INSTALL";
    // worksheet.getCell(`L${startIndex + 3}`).value = installValue;

    // Set a cell value to include a hyperlink only if there is a install XREF value
    if (installValue !== "") {
      worksheet.getCell(`X${startIndex + 3}`).value = {
        text: installValue,
        hyperlink: `${EBDTW_EJB_BASE}/Mobile_ERS/${installValue}/`
      }
    }

    worksheet.getCell(`X${startIndex + 3}`).font = {
      color: { argb: 'FF0000FF' }, // Blue color
      underline: true
    };

    //merge in 4 rows for values of below columns
    worksheet.mergeCells(`Y${startIndex}:Y${endIndex}`);  //Reduced Pressure Note
    worksheet.mergeCells(`Z${startIndex}:Z${endIndex}`);  //Lead Trade 
    worksheet.mergeCells(`AA${startIndex}:AA${endIndex}`);  //debug data
  }

  async function createAndPopulateExcel(xrefDataList: SystemTypeAndLeadTradeSearchResults[], paperlessSignatures: any, installSignatures: any) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('TECH EXP');

    // Define columns with headers and keys
    worksheet.columns = [
      { header: '', key: 'itemNo', width: 30 },
      { header: '', key: 'criticality', width: 5 },
      { header: '', key: 'hidden1', width: 0 },  //Column C
      { header: '', key: 'hidden2', width: 0 },
      { header: '', key: 'hidden3', width: 0 },
      { header: '', key: 'hidden4', width: 0 },
      { header: '', key: 'hidden5', width: 0 },
      { header: '', key: 'hidden6', width: 0 },
      { header: '', key: 'hidden7', width: 0 },
      { header: '', key: 'hidden8', width: 0 },
      { header: '', key: 'hidden9', width: 0 },
      { header: '', key: 'hidden10', width: 0 },
      { header: '', key: 'hidden11', width: 0 },
      { header: '', key: 'hidden12', width: 0 },
      { header: '', key: 'instHoseLength', width: 20 },
      { header: '', key: 'hydroTest', width: 10 },
      { header: '', key: 'labelPlate', width: 10 },
      { header: '', key: 'mfrDataQtrYear', width: 10 },
      { header: '', key: 'instDate', width: 10 },
      { header: '', key: 'reqdReplDate', width: 10 },
      { header: '', key: 'inspNotesRemarks', width: 40 },
      { header: '', key: 'infoRequired', width: 15 },
      { header: '', key: 'emptyColumn', width: 5 },
      { header: '', key: 'xrefsColumn', width: 20 },
      { header: '', key: 'reducedPressure', width: 10 },
      { header: '', key: 'buildXREFLeadTrade', width: 10 },
      { header: '', key: 'miscNotes', width: 40 },  //TODO Misc Notes to store data, hidden
    ];

    worksheet.mergeCells('O1:S1');
    worksheet.getCell('O1').value = "*NOFORN*";
    worksheet.mergeCells('T1:V1');
    worksheet.getCell('T1').value = `SHIP: ${hullSerial}`;

    worksheet.mergeCells('A2:A8');
    worksheet.getCell('A2').value = "ITEM NO.";
    worksheet.getCell('A2').font = { bold: true }
    worksheet.getCell(`A2`).alignment = { vertical: 'middle', horizontal: 'center' };

    worksheet.mergeCells('B2:B8');
    worksheet.getCell('B2').value = "CRITICALITY";
    worksheet.getCell(`B2`).alignment = { vertical: 'middle', horizontal: 'middle' };
    worksheet.getCell('B2').font = { bold: true }
    worksheet.getCell('B2').alignment = {
      textRotation: 90 // Rotates text 90 degrees clockwise
    };
    worksheet.mergeCells('O2:S2');
    // worksheet.getCell('C2').value = `RESULTS OF INSPECTION & TESTS`;
    worksheet.getCell('O2').value = `RESULTS OF INSPECTION & TESTS (${xrefDataList[0]?.totalResults})`;
    worksheet.getCell('O2').font = {
      name: 'Arial',
      size: 14,
      bold: true,
      color: { argb: 'ffff6347' } // poppy color (ARGB format)
    };

    worksheet.mergeCells('O3:O8');
    worksheet.getCell('O3').value = "INSTL HOSE LENGTH (IN)";
    worksheet.getCell('O3').font = { bold: true }
    worksheet.getCell('O3').alignment = { wrapText: true };

    worksheet.mergeCells('P3:P8');
    worksheet.getCell('P3').value = "INSP & HYDRO TEST";
    worksheet.getCell('P3').font = { bold: true }
    worksheet.getCell('P3').alignment = { wrapText: true };

    worksheet.mergeCells('Q3:Q8');
    worksheet.getCell('Q3').value = "LABEL PLATE ATCH";
    worksheet.getCell('Q3').font = { bold: true }
    worksheet.getCell('Q3').alignment = { wrapText: true };

    worksheet.mergeCells('R3:R8');
    worksheet.getCell('R3').value = "MFR DATA QTR/YEAR";
    worksheet.getCell('R3').font = { bold: true }
    worksheet.getCell('R3').alignment = { wrapText: true };

    worksheet.mergeCells('S3:S8');
    worksheet.getCell('S3').value = "INSTL DATE";
    worksheet.getCell('S3').font = { bold: true }
    worksheet.getCell('S3').alignment = { wrapText: true };

    worksheet.mergeCells('T2:T8');
    worksheet.getCell('T2').value = "REQD REPL DATE";
    worksheet.getCell('T2').font = { bold: true }
    worksheet.getCell('T2').alignment = { wrapText: true };

    worksheet.mergeCells('U2:U8');
    worksheet.getCell('U2').value = "INSP NOTES AND REMARKS";
    worksheet.getCell('U2').font = { bold: true }
    worksheet.getCell('U2').alignment = { wrapText: true };

    worksheet.mergeCells('V2:V8');
    worksheet.getCell('V2').value = "INFORMATION AS REQUIRED";
    worksheet.getCell('V2').font = { bold: true }
    worksheet.getCell('V2').alignment = { wrapText: true, textRotation: 90 };

    worksheet.mergeCells('X2:Y2');
    worksheet.getCell('X2').value = "REFERENCE INFO";
    worksheet.getCell('X2').font = {
      name: 'Arial',
      size: 14,
      bold: true,
      color: { argb: 'ffff6347' } // poppy color (ARGB format)
    };

    worksheet.mergeCells('X3:X8');
    worksheet.getCell('X3').value = "XREFS";
    worksheet.getCell('X3').font = { bold: true }
    worksheet.getCell('X3').alignment = { textRotation: 90 };

    worksheet.mergeCells('Y3:Y8');
    worksheet.getCell('Y3').value = "REDUCED PRESSURE NOTE";
    worksheet.getCell('Y3').font = { bold: true }
    worksheet.getCell('Y3').alignment = { wrapText: true, textRotation: 90 };

    worksheet.mergeCells('Z3:Z8');
    worksheet.getCell('Z3').value = "LEAD TRADE";
    worksheet.getCell('Z3').font = { bold: true }
    worksheet.getCell('Z3').alignment = { wrapText: true, textRotation: 90 };

    // Apply basic styling to the header row
    // worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF4CAF50' } // Green background
    };

    // You can also set other font properties like bold, italic, and color
    worksheet.getRow(1).font = {
      name: 'Arial',
      size: 20,
      bold: true,
      color: { argb: 'FF000000' } // black color (ARGB format)
    };
    worksheet.getRow(1).alignment = { vertical: 'middle', horizontal: 'center' };

    worksheet.getColumn("O").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' }; //Column C
    worksheet.getColumn("P").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("Q").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("R").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("S").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("T").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("U").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("V").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("W").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("X").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("Y").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("Z").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn("AA").alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };

    // worksheet.getColumn("C").hidden = true;  //TODO easily hide columns to move column C to column O?
    worksheet.getColumn("AA").hidden = true;

    // worksheet.getColumn(12).alignment = { wrapText: true, vertical: 'middle', horizontal: 'center' };
    worksheet.getColumn(23).fill = {
      type: 'pattern',
      pattern: 'darkTrellis',
      // fgColor: { argb: 'FF4CAF50' } // Green background
    };

    // worksheet.getColumn("M").hidden = true;

    //   export type FillPatterns =
    // | 'none' | 'solid'
    // | 'darkVertical' | 'darkHorizontal' | 'darkGrid' | 'darkTrellis' | 'darkDown' | 'darkUp'
    // | 'lightVertical' | 'lightHorizontal' | 'lightGrid' | 'lightTrellis' | 'lightDown' | 'lightUp'
    // | 'darkGray' | 'mediumGray' | 'lightGray' | 'gray125' | 'gray0625';


    let startIndex = 9;

    if (xrefDataList) {
      xrefDataList.forEach((xrefTop: any) => {
        xrefTop?.xrefDataList.forEach((xref: any) => {
          if (xref?.lt !== "356") {  //The do not want any soft delete records to show in the export report.  Defined as leadTrade 356

            let installXREFRecord = false;
            let paperLessInstallRecord;
            let currentXREF = xref.xref;
            let extraNotes = `${xref.part1}  ${xref.part2}`

            const buildReviewSign = getBuildReviewSign(xref.xref, paperlessSignatures?.data)

            const paperLessRecord = getPaperlessXREFSignature(xref.xref, paperlessSignatures?.data)

            const installXREF = getInstallXREF(xref.xref, xref.sec_id, xrefTop?.xrefDataList)

            if (currentXREF === installXREF) {
              extraNotes = "This is a install Record"
              installXREFRecord = true;
              paperLessInstallRecord = getPaperlessXREFSignature(installXREF, installSignatures?.data)

            }
            else if (installXREF !== "") {
              console.log(`Install XREF ${installXREF} found.  Get OQE install QTR and YEAR here`);
              extraNotes = "Build and Install XREFs found."
              paperLessInstallRecord = getPaperlessXREFSignature(installXREF, installSignatures?.data)
            }

            addFlexHoseRow(worksheet, startIndex, xref.sec_id, extraNotes, currentXREF, installXREF, paperLessRecord, paperLessInstallRecord, buildReviewSign, installXREFRecord, xref)
            startIndex = startIndex + 4;
          }
        });
      });
    }

    // Write the workbook to a file
    const flexHoseExportExcel = `Technical_Review_${getCurrentTimestampYYMMDDHHMM()}.xlsx`;

    await workbook.xlsx.writeBuffer().then(function (buffer: BlobPart) {
      // console.log(buffer);

      const blob = new Blob([buffer], { type: "applicationi/xlsx" });
      saveAs(blob, flexHoseExportExcel);
    });

  }

  useEffect(() => {
    return () => {
      cancelTokenSource.cancel();
    }
  }, []);

  useEffect(() => {

    if (flexReport) {
      const options: Options = {
        cancelTokenSource: cancelTokenSource,
        forceRefresh: true
      };

      (async () => {
        try {
          await dispatch(searchXREFsByHullandSystemType(options, "1", "100", hullSerial, "F")).then(({ totalPages }) => {
            setNumberOfPagesByHull(totalPages)
            dispatch(loadAllPagesForFlexHoseReport(options, hullSerial, "F", setPagesLoaded, totalPages)).catch(Error)
          })
        }
        catch (error: any) { }
      })();

      dispatch(getXREFsSignData(options, PROCESS_TYPES.FLEXHOSE, hullSerial))
      dispatch(getXREFsSignData(options, PROCESS_TYPES.FLEXHOSEI, hullSerial))
      setShouldGenerateReport(true);
    }

  }, [dispatch, flexReport, hullSerial])


  useEffect(() => {
    if (flexReport && pagesLoaded && shouldGenerateReport && hasAllFlexHoseDataLoaded()) {

      const testMergedAndSorted = getArrayMergedAndSorted(flexHoseSearchResults);

      executeFlexHoseReport(testMergedAndSorted, paperlessSignatures, installSignatures);
    }
  }, [flexReport, pagesLoaded, shouldGenerateReport, hasAllFlexHoseDataLoaded]);

  const executeFlexHoseReport = (xrefDataList: SystemTypeAndLeadTradeSearchResults[], paperlessSignatures: any, installSignatures: any) => {
    try {
      setShouldGenerateReport(false);

      if (isFlexHose(processType)) {
        createAndPopulateExcel(xrefDataList, paperlessSignatures, installSignatures);
      }
    } catch (error) {
      const alertDialogProps: AlertDialogProps = {
        open: true,
        onClose: handleCloseDialog,
        variant: "error",
        title: DEFAULT_ERROR_ALERT_TITLE,
        message: DEFAULT_ERROR_ALERT_MESSAGE,
        action: "close",
      };
      dispatch(setAlertDialogProps(alertDialogProps));
    } finally {
      setFlexReport(false);
      setPagesLoaded(false);
    }
  };

  function handleCloseDialog() {
    const alertDialogProps: AlertDialogProps = {
      open: false,
      onClose: () => { }
    };
    dispatch(setAlertDialogProps(alertDialogProps));
  }

  return (
    <>
      <ThisMayTakeFewMinutes open={flexReport} message={"Generating Report..."} />
    </>
  );

}
