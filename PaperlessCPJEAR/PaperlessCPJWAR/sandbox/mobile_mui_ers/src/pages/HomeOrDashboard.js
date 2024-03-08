import React from "react";
import Home from "./Home";
import Dashboard from "./Dashboard";
import queryString from "query-string";
import SearchResultsPage from "./SearchResultsPage";

const HomeOrDashboard = props => {

  let xref = null
  let joint = null
  let hull = null

  if(props.queryStrings){
    const values = queryString.parse(props.queryStrings.location.search)
    xref = values.record
    joint = values.joint
    hull = values.hull // for joint and hull search page
    // console.log("TESTING PATH PARAMS")
    // console.log(values)
    // console.log(hull)
    // console.log(joint)
  }

  return (
    <div>
    {xref ? (
        <Dashboard
        xref={xref}
        propsData={props.propsData}
        handleSubmit={props.handleSubmit}
        fetchMyInfoOQE={props.fetchMyInfoOQE}
        updateOverrides={props.updateOverrides}
        />
    ) : (joint && hull) ? (
      <SearchResultsPage
        joint={joint}
        hull={hull}
        handleSubmit={props.handleSubmit}
      //jointHullXREFs={jointHullXREFs}
      //openXREFHandleSubmit={openXREFHandleSubmit}
      //notFound={notFound}
      />
    ) : (
        <Home
        propsData={props.propsData}
        handleChange={props.handleChange}
        handleSubmit={props.handleSubmit}
        />
    )}
    </div>
  );
};

export default HomeOrDashboard;
