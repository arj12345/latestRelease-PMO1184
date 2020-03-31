import React, { Component } from 'react';
import './App.css';
import MMAPNavigationBar from './components/MMAPNavigationBar';
// import UserInfo from './components/UserInfo';
import Home from './Home';

class App extends React.Component {
  render() {

    return (
      <div className="App">
        <MMAPNavigationBar />
        {/* <UserInfo /> */}
        <Home />

      </div>
    );
  }
}

export default App;