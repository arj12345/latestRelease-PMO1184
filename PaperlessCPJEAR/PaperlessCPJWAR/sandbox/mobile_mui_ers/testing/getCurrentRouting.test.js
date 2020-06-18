import CPJJoint from "../src/components/customShared/CPJJoint";

const DESCRIBE = "*********** PPLSCPJ GET Web Service Test(s) **************";
const TEST = "Test getCurrentRouting Record from Routing Summary Table";
const TEST2 = "Test get current routing Record from the overall data table";

// xrefId,
// xrefSeq,
// processType,
// hull,
// jointNumber,
// userInfo,
// handleSubmit

describe(DESCRIBE, () => {

  const userInfo = {userid:"nla"};
  const testJoint = new CPJJoint("9A53B", "01", "P2", '123', null, userInfo, null);
  test(TEST, () => {
    return testJoint.getCurrentRoutingFromRoutingsSummaryTable();
  });
  test(TEST2, () => {
    return testJoint.getOverallDataRecord();
  });
});

const displaySuccessfulResults = response => {
  console.log("Code: " + response.status);
  console.log("Status: " + response.statusText);
  console.log(response.data);
};

const displayErrors = error => {
  console.log("Code: " + error.response.status);
  console.log("Status: " + error.response.statusText);
  console.log(error.response.data);
};
