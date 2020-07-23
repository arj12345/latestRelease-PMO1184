import React from "react";
import ClickableXREFLink from "../components/customShared/ClickableXREFLink";

const JointHullERSList = ({ jointHullXREFs, openXREFHandleSubmit }) => {
  const showListOfXREFs = () => {
    const xrefsList = [];

    // console.log(`Show XREF Lists Length ${jointHullXREFs.length}`);

    jointHullXREFs.map((jointHullXREF, index) => {
      xrefsList.push(
        <ClickableXREFLink
          key={index}
          text={jointHullXREF}
          onClick={() => openXREFHandleSubmit(jointHullXREF)}
        />
      );
    });

    return xrefsList;
  };

  const showThis = jointHullXREFs.length > 0 ? showListOfXREFs() : null;

  return <>{showThis}</>;
};

export default JointHullERSList;
