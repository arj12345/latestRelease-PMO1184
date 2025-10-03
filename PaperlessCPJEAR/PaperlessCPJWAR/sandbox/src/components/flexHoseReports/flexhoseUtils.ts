export function sortFlexHoseReportFunction(a: any, b: any) {
  let itemNo1 = a?.sec_id
  let itemNo2 = b?.sec_id

  if (!itemNo1 && !itemNo2) return 0;
  // If a is falsy, move it to the bottom
  if (!itemNo1) return 1;
  // If b is falsy, move it to the bottom
  if (!itemNo2) return -1;

  let beginItemNo1
  let endItemNo1
  let beginItemNo2
  let endItemNo2

  let vaItemNumberFlag = false //For VA sorting, if a sec id contains ITEM number then it should have highest priority and move to the top of sort. 

  if (itemNo1?.includes("ITEM")) {

    vaItemNumberFlag = true;

    let [before, after] = itemNo1.split("ITEM");
    beginItemNo1 = before?.trim()
    endItemNo1 = after?.trim();
    if (Number.isNaN(endItemNo1)) {
    }
    else {
      endItemNo1 = String(endItemNo1).padStart(4, '0');
    }
  }

  if (itemNo2?.includes("ITEM")) {

    vaItemNumberFlag = true;

    let [before, after] = itemNo2.split("ITEM");
    beginItemNo2 = before?.trim()
    endItemNo2 = after?.trim();

    if (Number.isNaN(endItemNo2)) {
    }
    else {
      endItemNo2 = String(endItemNo2).padStart(4, '0');
    }
  }

  if (itemNo1?.includes("-H")) {
    let [before, after] = itemNo1.split("-H");
    beginItemNo1 = before?.trim()

    endItemNo1 = after?.trim();
    if (Number.isNaN(endItemNo1)) {
    }
    else {
      endItemNo1 = String(endItemNo1).padStart(4, '0'); // Result: "005"
    }
  }

  if (itemNo2?.includes("-H")) {
    let [before, after] = itemNo2.split("-H");
    beginItemNo2 = before?.trim()

    endItemNo2 = after?.trim();

    if (Number.isNaN(endItemNo2)) {
    }
    else {
      endItemNo2 = String(endItemNo2).padStart(4, '0'); // Result: "005"
    }
  }

  //Check if split and beginItem number match then we can compare the padded item numbers next
  if ((beginItemNo1 === beginItemNo2) && (endItemNo1 || endItemNo2)) {
    itemNo1 = endItemNo1
    itemNo2 = endItemNo2
  }

  if (vaItemNumberFlag && endItemNo1) {
    itemNo1 = endItemNo1
  }
  if (vaItemNumberFlag && endItemNo2) {
    itemNo2 = endItemNo2
  }

  // if (itemNo1 === "2" || itemNo2 === "2") {
  //   debugger
  // }

  return itemNo1.localeCompare(itemNo2)

  // myArray.sort((a, b) => {
  //   // Check if both are falsy or both have values
  //   if (!a.myAttribute && !b.myAttribute) return 0;
  //   // If a is falsy, move it to the bottom
  //   if (!a.myAttribute) return 1;
  //   // If b is falsy, move it to the bottom
  //   if (!b.myAttribute) return -1;

  //   // If both attributes have values, compare them alphabetically
  //   if (a.myAttribute < b.myAttribute) return -1;
  //   if (a.myAttribute > b.myAttribute) return 1;
  //   return 0;
  // });


  // const aInt = parseInt(a);
  // const bInt = parseInt(b);

  // if (aInt === bInt) {
  //   return 0
  // } else {
  //   return (aInt > bInt ? -1 : 1)
  // }
}

