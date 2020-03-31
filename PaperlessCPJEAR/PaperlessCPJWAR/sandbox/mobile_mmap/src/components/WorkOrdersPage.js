import { Box, CircularProgress, Container } from "@material-ui/core/";
import axios from "axios";
import React, { useEffect, useState } from "react";
import PrepAndShowWorkOrdersTable from "./PrepAndShowWorkOrdersTable";

const WorkOrdersPage = () => {
  const [loadingTable, setLoadingTable] = useState(false);
  const [totalWorkOrderCount, setWorkOrderCount] = useState(0);
  const [allWorkOrders, setWorkOrdersMap] = useState([]);

  useEffect(() => {
    console.log("componentDidMount Work Orders");
    getWebServiceData();
  }, []);

  const getWebServiceData = () => {
    const url = "/PPLSCPJ/rest/getAllOrderStatus";
    setLoadingTable(true);

    axios
      .get(url)
      .then(response => {
        console.log(response.data);
        setWorkOrderCount(response.data.data.length);
        setWorkOrdersMap(response.data.data);
        setLoadingTable(false);
      })
      .catch(function(error) {
        console.log(error);
        setLoadingTable(false);
      });
  };

  return (
    <>
      {loadingTable ? (
        <Container fixed maxWidth="xl">
          <Box style={{ marginTop: "10%", marginLeft: "5%" }}>
            <CircularProgress color="secondary" />
          </Box>
          <Box style={{ marginTop: "5px", marginLeft: "5%" }}>
            Loading JIT Work Orders, please wait...
          </Box>
        </Container>
      ) : (
        <PrepAndShowWorkOrdersTable
          workOrders={allWorkOrders}
          totalWorkOrderCount={totalWorkOrderCount}
        />
      )}
    </>
  );
};

export default WorkOrdersPage;
