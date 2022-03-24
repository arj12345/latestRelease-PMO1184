import React from "react";
import ERSTablesDense from "../customShared/ERSTablesDense";

// const propTypes = {};
// const defaultProps = {};

const tableHeader = [
  {
    title: "",
    field: "displayOrder",
    // cellStyle: {
    //   textAlign: "center"
    // }
  },
  {
    title: "Joint",
    field: "joint",
    cellStyle: {
      // width: "200%",  //Double the column width size to fit Joint Names without wrap
      whiteSpace: "nowrap",
      // align: "center"
    }
  },
  {
    title: "XREF",
    field: "xref",
    cellStyle: {
      // align: "center"
      // width: "130%",  //Double the column width size to fit Joint Names without wrap
      // textAlign: "left"
    }
  },
  {
    title: "Sequence",
    field: "seq"
  },
  {
    title: "Status",
    field: "status"
  },
  {
    title: "Level",
    field: "level",
    cellStyle: {
      textAlign: "center"
    }
  },
  {
    title: "Secondary ID",
    field: "secId",
    cellStyle: {
      whiteSpace: "nowrap",
    }
  },
  {
    title: "Secondary ID Extension",
    field: "secIdExt",
    // width: 400,
    // maxWidth: 500,
    // cellStyle: {
    //   wordBreak: "break-all"
    // }
  }
];


const prepareRows = (relatedXREFS) => {
  let rows = [];

  relatedXREFS.map((relatedXREF, index) => {
    rows.push({
      key: index,
      displayOrder: index + 1,
      joint: relatedXREF.joint,
      xref: relatedXREF.xref,
      status: relatedXREF.status,
      level: relatedXREF.level,
      seq: relatedXREF.seq,
      secId: relatedXREF.secId,
      secIdExtint: relatedXREF.secIdExt,
    });
  });

  return rows;
};


const PrepAndShowRelatedXREFs = ({ relatedXREFS }) => {
  const rows = prepareRows(relatedXREFS);

  return (
    <>
      <ERSTablesDense
        tableTitle="RelatedXREFs"
        header={tableHeader}
        rows={rows}
        detailsTT={""}
        sortable={true}
        searchable={true}
        showToolBar={true}
      />
    </>
  );
};

// PrepAndShowRelatedXREFs.propTypes = propTypes;
// PrepAndShowRelatedXREFs.defaultProps = defaultProps;

export default PrepAndShowRelatedXREFs;
