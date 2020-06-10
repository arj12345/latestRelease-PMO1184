import React from "react";
import CustomLabelDataRow from "../customShared/CustomLabelDataRow";
import { Divider } from "@material-ui/core/";

function printTableRecords(table, tableTitle) {
  document.write(
    "<br><b>" +
      tableTitle.toUpperCase() +
      " (" +
      table.length +
      " Records) </b><br>"
  );
  // document.write("<br>Number of Table Records: " + table.length);

  table.map((record, index) => {
    //Each object here represents one record in the table.
    document.write("<br>" + (index + 1) + ". <br>");

    for (let columnField in record) {
      document.write(columnField + " = " + record[columnField] + "<br>");
    }
  });
}

function getNameValueList(table) {
  const nameValuePairList = [];

  table.map((record, index) => {
    nameValuePairList.push(index + 1 + ".");
    nameValuePairList.push(<Divider key={index}/>);

    for (let columnField in record) {
      // document.write(columnField + " = " + record[columnField] + "<br>");
      nameValuePairList.push(
        <CustomLabelDataRow
          key={columnField + index}
          label={columnField}
          labelData={record[columnField]}
          customColor="#2ecc71"
        />
      );
    }
  });

  return nameValuePairList;
}

const getAllTableData = response => {
  const tablesWithDataList = [];

  if (response) {
    // const responseLength = Object.keys(response).length;
    const responseMap = Object.keys(response);

    //At this point PPLSCPJ json array can contain a list of data records or a nested array of tables and the corresponding table records.
    //  We will need to parse through the json to determine if it is one table or multiple tables.
    // console.log("Possible Tables: " + responseLength);

    responseMap.map((possibleTable, index) => {
      // console.log(possibleTable);
      //   console.log("Records length:" + Object.keys(record).length);
      // console.log("Record Key" + Object.keys(record));
      //   const paginSize = response[record].length;

      //For PPLSCPJ Services that hit only one table these records are always a number e.g.  0, 1, 2, 3 etc..
      //  For any services that return data from multiple tables such as gatherAllData it provides a String value. e.g.  comments, routings
      //  This we will define as the table list.
      isNaN(possibleTable)
        ? // console.log("Not a Number Found:" + record),
          // printTableRecords(getListOfLabels(response[record]), record)
          (
            tablesWithDataList.push(
            possibleTable +
              " Table - Number of Records: " +
              response[possibleTable].length
          ),
          tablesWithDataList.push(<Divider key={index}/>),
          tablesWithDataList.push(getNameValueList(response[possibleTable])))
        : null;
    });
  }

  return tablesWithDataList;
};

export default function EBServiceAllDataInfoSection({ ebGatherAllData }) {
  const showThis = ebGatherAllData ? getAllTableData(ebGatherAllData) : [];

  return <>{showThis}</>;
}
