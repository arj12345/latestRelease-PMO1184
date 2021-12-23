import React, { useState, useEffect } from "react";
import { EBDT_BASE, MOBILE_MMAP_BASE, CREDS_LOCAL } from "../Constants";
import PrepAndShowJointsTable from "./PrepAndShowJointsTable";
import axios from "axios";
import { parseString } from "xml2js";

const CPJJointHullsTablePage = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Default Name");
  const [allJoints, setJointsMap] = useState([]);

  useEffect(() => {
    // getUserInformation();
    getJointInformation();
  }, []);
  
  const getJointInformation = () => {
    
    console.log("Getting AutoCPJ Joint Hull Information...");

    axios
      .get(`${EBDT_BASE}${MOBILE_MMAP_BASE}/GetJointHullRecords`, CREDS_LOCAL)
      .then(function (response) {

        // parsing xml data
        parseString(response.data, function (err, r) {

          // parsing to json
          let data = JSON.stringify(r)

          const hullRecords = r.JointHullRecordCollection.JointHullRecords ? r.JointHullRecordCollection.JointHullRecords : []

          // display the json data
          console.log("Joint Hull Records: ", data);

          setJointsMap(hullRecords);


        });
      })
      .catch(function (error) {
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
      .catch(function (error) {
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
