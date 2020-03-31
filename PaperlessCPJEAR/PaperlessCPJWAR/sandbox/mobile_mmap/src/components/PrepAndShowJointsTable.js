import React from "react";
// import RoutingsOQERow from "./RoutingsOQERow";
import ERSTables from "./ERSTables";

const propTypes = {};
const defaultProps = {};

const jointHullsTableHeader = [
  {
    title: "Hull Number",
    field: "hullNumber"
  },
  {
    title: "Hull Code",
    field: "hullCode"
  },
  { title: "Shipyard", field: "shipYard" },
  {
    title: "CSA",
    field: "csa"
  }
];

const prepareRows = jointHulls => {
  let jointRows = [];

  // console.log("Joint Hull Rows");
  // console.log(joinHulls);

  jointHulls.map((joint, index) => {
    jointRows.push({
      key: index,
      hullNumber: joint.hullNum,
      hullCode: joint.hullCode,
      shipYard: joint.shipyard,
      csa: joint.csa
    });
  });
  return jointRows;
};

const PrepAndShowRoutingsTable = ({ jointHulls }) => {
  const rows = prepareRows(jointHulls);

  return (
    <>
      <ERSTables
        tableTitle="Joint Hulls"
        header={jointHullsTableHeader}
        rows={rows}
        detailsTT="Show Details Objective Quality Evidence"
      />
    </>
  );
};

PrepAndShowRoutingsTable.propTypes = propTypes;
PrepAndShowRoutingsTable.defaultProps = defaultProps;

export default PrepAndShowRoutingsTable;
