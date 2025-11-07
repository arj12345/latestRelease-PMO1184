import { SystemTypeAndLeadTradeSearchResults } from "../../model/ers/ErsSearch";

export function sortFlexHoseReportFunction(a: any, b: any) {

  const ITEM_NO = "ITEM"  //Special keyword for VA sorting logic
  const DASH_H = "-H"  //Special keyword for OR sorting logic
  const DASH = "-"  //Special keyword for Edge cases sorting logic.  e.g. H3301 ITEM C100- 9 vs H3301 ITEM C97-100

  let itemNo1 = a?.sec_id
  let itemNo2 = b?.sec_id

  if (!itemNo1 && !itemNo2) return 0;
  // If a is falsy, move it to the bottom
  if (!itemNo1) return 1;
  // If b is falsy, move it to the bottom
  if (!itemNo2) return -1;

  let beginItemNo1
  let endItemNo1
  let endItemNo1SpecialLetter = "" //Edge Cases e.g. MHC-HH3 vs MCH-HC2
  let beginItemNo2
  let endItemNo2
  let endItemNo2SpecialLetter = "" //Edge Cases e.g. MHC-HH3 vs MCH-HC2

  let vaItemNumber1Flag = false //For VA sorting, if a sec id contains ITEM number then it should have highest priority and move to the top of sort. 
  let vaItemNumberEdge1Flag = false //For VA sorting, if a sec id contains ITEM number and there is a missile tube letter after ITEM
  let vaItemNumber2Flag = false //For VA sorting, if a sec id contains ITEM number then it should have highest priority and move to the top of sort. 
  let vaItemNumberEdge2Flag = false //For VA sorting, if a sec id contains ITEM number and there is a missile tube letter after ITEM 
  let orDashH1Flag = false //For OR sorting, if a sec id contains -H number then it should have second highest priority and move to the top of sort behind ITEM. 
  let orDashHEdge1Flag = false
  let orDashH2Flag = false //For OR sorting, if a sec id contains -H number then it should have second highest priority and move to the top of sort behind ITEM. 
  let orDashHEdge2Flag = false

  if (itemNo1?.includes(ITEM_NO)) {
    vaItemNumber1Flag = true;
    let [before, after] = itemNo1.split(ITEM_NO);
    beginItemNo1 = before?.trim()
    endItemNo1 = after?.trim();
    if (isNaN(endItemNo1)) {
      vaItemNumberEdge1Flag = true
      endItemNo1SpecialLetter = endItemNo1.slice(0, 1); // Extracts the character at index 0 up to (but not including) index 1
      const firstCharRemoved = endItemNo1.slice(1)  //Removes the first char from string.  e.g. C100 becomes 100
      const [before, after] = firstCharRemoved.split(DASH);
      endItemNo1 = String(before).padStart(20, '0');
    }
    else {
      endItemNo1 = String(endItemNo1).padStart(20, '0');
    }
  }

  if (itemNo2?.includes(ITEM_NO)) {
    vaItemNumber2Flag = true;
    let [before, after] = itemNo2.split(ITEM_NO);
    beginItemNo2 = before?.trim()
    endItemNo2 = after?.trim();

    if (isNaN(endItemNo2)) {
      vaItemNumberEdge2Flag = true
      endItemNo2SpecialLetter = endItemNo2.slice(0, 1); // Extracts the character at index 0 up to (but not including) index 1
      const firstCharRemoved = endItemNo2.slice(1)
      const [before, after] = firstCharRemoved.split(DASH);
      endItemNo2 = String(before).padStart(20, '0');
    }
    else {
      endItemNo2 = String(endItemNo2).padStart(20, '0');
    }
  }

  if (itemNo1?.includes(DASH_H)) {
    orDashH1Flag = true;
    let [before, after] = itemNo1.split(DASH_H);
    beginItemNo1 = before?.trim()

    endItemNo1 = after?.trim();
    if (isNaN(endItemNo1)) {
      orDashHEdge1Flag = true
      endItemNo1SpecialLetter = endItemNo1.slice(0, 1); // Extracts the character at index 0 up to (but not including) index 1
      const firstCharRemoved = endItemNo1.slice(1)  //Removes the first char from string.  e.g. C100 becomes 100
      const [before, after] = firstCharRemoved.split(DASH);
      endItemNo1 = String(before).padStart(20, '0');
    }
    else {
      endItemNo1 = String(endItemNo1).padStart(20, '0'); // Result: "005"
    }
  }

  if (itemNo2?.includes(DASH_H)) {
    orDashH2Flag = true;
    let [before, after] = itemNo2.split(DASH_H);
    beginItemNo2 = before?.trim()
    endItemNo2 = after?.trim();
    if (isNaN(endItemNo2)) {
      orDashHEdge2Flag = true
      endItemNo2SpecialLetter = endItemNo2.slice(0, 1); // Extracts the character at index 0 up to (but not including) index 1
      const firstCharRemoved = endItemNo2.slice(1)  //Removes the first char from string.  e.g. C100 becomes 100
      const [before, after] = firstCharRemoved.split(DASH);
      endItemNo2 = String(before).padStart(20, '0');
    }
    else {
      endItemNo2 = String(endItemNo2).padStart(20, '0'); // Result: "005"
    }
  }

  if (vaItemNumber1Flag && orDashH2Flag) {  //Moves all ITEM keys before -H keys
    return -1;  //Move Item A before -H B
  }
  else if (vaItemNumber2Flag && orDashH1Flag) { //Moves all ITEM keys before -H keys
    return 1; //Move Item B before -H A
  }
  else if (vaItemNumber1Flag && !vaItemNumberEdge1Flag && vaItemNumberEdge2Flag) { //Moves all ITEM keys before no keywords
    return -1;  //Move Item A before edge case B
  }
  else if (vaItemNumber2Flag && !vaItemNumberEdge2Flag && vaItemNumberEdge1Flag) {  //Moves all ITEM keys before no keywords
    return 1;  //Move Item B before edge case A
  }
  else if (orDashH1Flag && !orDashHEdge1Flag && orDashHEdge2Flag) {  //Moves all ITEM keys before no keywords
    return -1;  //Move Item A before edge case B
  }
  else if (orDashH2Flag && !orDashHEdge2Flag && orDashHEdge1Flag) {  //Moves all ITEM keys before no keywords
    return 1;  //Move Item B before edge case A
  }
  else if (vaItemNumber1Flag && !vaItemNumber2Flag && !orDashH2Flag) {
    return -1;  //Move Item A before -H B
  }
  else if (vaItemNumber2Flag && !vaItemNumber1Flag && !orDashH1Flag) {
    return 1;  //Move Item A before -H B
  }
  else if (orDashH1Flag && !vaItemNumber2Flag && !orDashH2Flag) {
    return -1;  //Move Item A before -H B
  }
  else if (orDashH2Flag && !vaItemNumber1Flag && !orDashH1Flag) {
    return 1;  //Move Item A before -H B
  }
  //If both are edge cases for same keyword need to compare letter first before numbers, e.g. MHC-HH3 vs MCH-HC2
  else if ((orDashHEdge1Flag && orDashHEdge2Flag) || (vaItemNumberEdge1Flag && vaItemNumberEdge2Flag)) {  
    if (endItemNo1SpecialLetter === endItemNo2SpecialLetter && endItemNo1 && endItemNo2) {
      return endItemNo1.localeCompare(endItemNo2)
    } else {
      return endItemNo1SpecialLetter.localeCompare(endItemNo2SpecialLetter)
    }
  }


  //Check if split and beginItem number match then we can compare the padded item numbers next
  if ((beginItemNo1 === beginItemNo2) && (endItemNo1 || endItemNo2)) {
    itemNo1 = endItemNo1
    itemNo2 = endItemNo2
  }

  return itemNo1.localeCompare(itemNo2)
}


export function getCurrentTimestampYYMMDDHHMM() {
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

export function getArrayMergedAndSorted(flexHoseSearchResults: SystemTypeAndLeadTradeSearchResults[]) {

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

  const oneRecordSet: SystemTypeAndLeadTradeSearchResults = {
    totalResults: totalResults,
    totalPages: totalPages,
    xrefDataList: mergedArray,
    isLoading: isLoading
  }
  allXREFsByHullSystemType.push(oneRecordSet);

  return allXREFsByHullSystemType;
}

