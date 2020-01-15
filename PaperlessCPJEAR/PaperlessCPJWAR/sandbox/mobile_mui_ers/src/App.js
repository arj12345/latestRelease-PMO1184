import React from "react";
import "./App.css";
import MERSNavBar from "./components/MERSNavBar";
import XREF from "./components/XREF";
import Box from "@material-ui/core/Box";

class App extends React.Component {
  render() {
    return (
      <div className="App">
        <MERSNavBar />
        <Box p={2}>
          <XREF />
        </Box>
      </div>
    );
  }
}

export default App;
