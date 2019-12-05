import React, {Component} from 'react';
import './App.css';
import PrimarySearchAppBar from './components/PrimarySearchAppBar';
import UserInfo from './components/UserInfo';
import JointHulls from './components/JointHulls';
import XREF from './components/XREF';
// import { AppBar } from '@material-ui/core';

class App extends React.Component {
  render(){

    return (
      <div className="App">
      <PrimarySearchAppBar/>
      <UserInfo/>
      <XREF/>
      {/* <JointHulls/> */}
    </div>
  );
}
}

export default App;