import React from "react";
import Home from "./Home";
import Dashboard from "./Dashboard";
import queryString from "query-string";

const HomeOrDashboard = props => {

  let xref = null

  if(props.queryStrings){
    const values = queryString.parse(props.queryStrings.location.search)
    xref = values.record
  }

  return (
    <div>
    {xref ? (
        <Dashboard
        xref={xref}
        propsData={props.propsData}
        handleSubmit={props.handleSubmit}
        fetchMyInfoOQE={props.fetchMyInfoOQE}
        />
    ):(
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
