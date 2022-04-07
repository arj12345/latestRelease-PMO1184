import React from "react";
import WebServicesTable from "../customShared/WebServicesTable";
import ServicesReport from "./ServicesReport";
import Button from "@material-ui/core/Button";

const propTypes = {};
const defaultProps = {};

function printMultiTableRecords(tables) {
  document.write("Number of Tables : " + tables.length);

  tables.map((table, index) => {
    const tableOK = Object.keys(table);

    console.log(tableOK);

    printTableRecords(tableOK, table);
  });
}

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

const getListOfTables = (response, serviceName) => {
  const tableList = [];
  const responseLength = Object.keys(response).length;
  const responseMap = Object.keys(response);

  //At this point PPLSCPJ json array can contain a list of data records or a nested array of tables and the corresponding table records.
  //  We will need to parse through the json to determine if it is one table or multiple tables.
  console.log("Possible Tables: " + responseLength);

  responseMap.map((record, index) => {
    // console.log(record);
    // console.log("Records length:" + Object.keys(record).length);
    // console.log("Record Key" + Object.keys(record));

    //For PPLSCPJ Services that hit only one table these records are always a number e.g.  0, 1, 2, 3 etc..
    //  For any services that return data from multiple tables such as gatherAllData it provides a String value. e.g.  comments, routings
    //  This we will define as the table list.
    isNaN(record)
      ? tableList.push(response[record])
      : // printTableRecords(response[record], record))
      null;
  });

  //If the list of tables is zero at this point then we only have one table from the json response.
  // tableList.length === 0
  //   ? // tableList.push(TableAndRecords(serviceName, response)),
  //     // printTableRecords(response, serviceName),
  //     // setTableMap(tableList)
  //   : // setTableMap('table:' + serviceName, 'records:'+ [response])
  //     // setTableMap([response],[serviceName][response],[serviceName])
  //     null;

  // console.log(allRecords);

  return tableList;
};

const returnListOfTablesToShow = (response, serviceName) => {
  const tableList = [];
  const responseLength = Object.keys(response).length;
  const responseMap = Object.keys(response);

  //At this point PPLSCPJ json array can contain a list of data records or a nested array of tables and the corresponding table records.
  //  We will need to parse through the json to determine if it is one table or multiple tables.
  console.log("Possible Tables: " + responseLength);

  responseMap.map((record, index) => {
    // console.log(record);
    console.log("Records length:" + Object.keys(record).length);
    // console.log("Record Key" + Object.keys(record));
    const paginSize = response[record].length;


    //For PPLSCPJ Services that hit only one table these records are always a number e.g.  0, 1, 2, 3 etc..
    //  For any services that return data from multiple tables such as gatherAllData it provides a String value. e.g.  comments, routings
    //  This we will define as the table list.
    isNaN(record)
      ? tableList.push(
        <WebServicesTable
          key={index}
          tableTitle={record}
          header={prepareHeader(response[record])}
          rows={response[record]}
          paginSize={paginSize}
        />
      )
      : // printTableRecords(response[record], record))
      null;
  });

  //If the list of tables is zero at this point then we only have one table from the json response.
  tableList.length === 0 ?
    tableList.push(
      <WebServicesTable
        key={serviceName}
        tableTitle={serviceName}
        header={prepareHeader(response)}
        rows={response}
        paginSize={responseLength}
      />
    )
    : // printTableRecords(response[record], record))
    null;
  //   ? // tableList.push(TableAndRecords(serviceName, response)),
  //     // printTableRecords(response, serviceName),
  //     // setTableMap(tableList)
  //   : // setTableMap('table:' + serviceName, 'records:'+ [response])
  //     // setTableMap([response],[serviceName][response],[serviceName])
  //     null;

  // console.log(allRecords);

  return tableList;
};

const prepareHeader = records => {
  const header = [];

  const firstRecord = records ? records[0] : null;

  for (let columnField in firstRecord) {
    //  alert(columnField + " --> " + firstRecord[columnField]);
    // console.log(columnField + " --> " + firstRecord[columnField]);
    header.push({
      title: columnField,
      field: columnField
    });
  }

  return header;
};

const cleanPrimaryKeyTableRecords = (records, tableTitle) => {
  let cleanedUpRecords = [];

  //gatherAllData service needs to be treated as a special case because the json data is broken down into 4 subcategories of tables
  if (tableTitle.includes("gatherAllData")) {
    cleanedUpRecords = records;
  }
  else {

    (records instanceof Array) && records.map(record => {
      let jsonStringify = JSON.stringify(record);

      //regex checks probably won't work for all tables.  Currently fixes the primary key json issues with Mobile ERS kafka and routings table
      let rex1 = /"id":{/
      // let rex2 = /},/
      let rex2 = /"_persistence_fetchGroup":null},/

      jsonStringify = jsonStringify.replace(rex1, "")
      jsonStringify = jsonStringify.replace(rex2, "")


      cleanedUpRecords.push(JSON.parse(jsonStringify))
    })
  }

  return cleanedUpRecords;
}

const PrepAndShowTable = ({ records, tableTitle }) => {

  if (records && records <= 0) {
    return null
  }

  console.log(`Prep And Show Table  ${tableTitle}`);
  console.log(records);

  const cleanRecords = cleanPrimaryKeyTableRecords(records, tableTitle);
  // const cleanRecords = records;

  const listOfTables = returnListOfTablesToShow(cleanRecords, tableTitle);

  console.log("List of Tables");
  console.log(listOfTables);

  if (listOfTables.length > 0) {
    return <>
      {/* <ServicesReport records={records} title={tableTitle}/> */}

      {listOfTables
      }</>;
  } else {
    const tableHeader = prepareHeader(cleanRecords);

    return (
      <>
        {/* <ServicesReport />
        <WebServicesTable
        tableTitle={tableTitle}
          header={tableHeader}
          rows={records}
        /> */}
      </>
    );
  }
};

// PrepAndShowTable.propTypes = propTypes;
// PrepAndShowTable.defaultProps = defaultProps;

export default PrepAndShowTable;
