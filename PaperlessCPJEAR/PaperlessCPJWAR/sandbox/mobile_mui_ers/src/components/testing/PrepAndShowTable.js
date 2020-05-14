import React, { useState } from "react";
import WebServicesTable from "../customShared/WebServicesTable";

const propTypes = {};
const defaultProps = {};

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

const PrepAndShowTable = ({ records, tableTitle }) => {
  const tableHeader = prepareHeader(records);

  return (
    <>
      <WebServicesTable
        tableTitle={tableTitle}
        header={tableHeader}
        rows={records}
      />
    </>
  );
};

PrepAndShowTable.propTypes = propTypes;
PrepAndShowTable.defaultProps = defaultProps;

export default PrepAndShowTable;
