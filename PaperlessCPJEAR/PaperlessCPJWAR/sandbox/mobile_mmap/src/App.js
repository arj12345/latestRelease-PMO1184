import React, { Component } from 'react';
import './App.css';
import PrimarySearchAppBar from './components/PrimarySearchAppBar';
import UserInfo from './components/UserInfo';
import JointHulls from './components/JointHulls';
import XREF from './components/XREF';
import Home from './Home';
import Grid from '@material-ui/core/Grid';

class App extends React.Component {
  render() {

    return (
      <div className="App">
        <PrimarySearchAppBar />
        {/* <Grid
          container
          alignContent="stretch"
          direction="column"
          justify="left"
          alignItems="center"
        > */}
          {/* <UserInfo /> */}
          <Home />
        {/* </Grid> */}

      </div>
    );
  }
}

export default App;