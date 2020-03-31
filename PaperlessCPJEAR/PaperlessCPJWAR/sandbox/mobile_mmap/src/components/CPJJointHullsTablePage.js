import React, { useState, useEffect } from "react";
import { EBDT_BASE } from "../Constants";
import PrepAndShowJointsTable from "./PrepAndShowJointsTable";
import axios from "axios";

const CPJJointHullsTablePage = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Default Name");
  const [allJoints, setJointsMap] = useState([]);

  useEffect(() => {
    console.log("componentDidMount");
    // getUserInformation();
    getJointInformation();
  }, []);

  const getJointInformation = () => {
    // const userInformation = EBDT_BASE + "/rest_ejb/was.1/user/personInfo";
    // const getRoutingPath = '/PPLSCPJ/rest/getAllOrderStatus'
    const getRoutingPath = "/PPLSCPJ/rest/getAllJointHulls";

    axios
      .get(getRoutingPath)
      .then(response => {
        console.log(response.data);
        setJointsMap(response.data.data);
      })
      .catch(function(error) {
        console.log(error);
      });
  };

  const getUserInformation = () => {
    const userInformation = EBDT_BASE + "/rest_ejb/was.1/user/personInfo";

    axios
      .get(userInformation)
      .then(response => {
        setName(response.data.givenname);
        // console.log(response);
        //   this.setState({ firstName: response.data.givenname });
        //   this.setState({ lastName: response.data.surname });
        //   this.setState({ jobTitle: response.data.title });
      })
      .catch(function(error) {
        console.log(error);
      });
  };

  const getJointHullDisplay = allJoints => {
    const pageDisplay = [];

    console.log(allJoints);

    allJoints.map((joint, index) => pageDisplay.push(<li>{joint.hullNum}</li>));

    return pageDisplay;
  };

  return (
    <>
      <PrepAndShowJointsTable jointHulls={allJoints} />
      {/* {getJointHullDisplay(allJoints)} */}
    </>
  );
};

export default CPJJointHullsTablePage;
