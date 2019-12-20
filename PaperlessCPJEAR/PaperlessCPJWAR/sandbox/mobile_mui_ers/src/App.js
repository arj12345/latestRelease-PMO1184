import React, { Component } from 'react';
import './App.css';
import MERSNavBar from './components/MERSNavBar';
import XREFInfoPage from './pages/XREFInfoPage';
import XREF from './components/XREF';

class App extends React.Component {
  render() {

    return (
      <div className="App">
        <MERSNavBar />
        {/* <XREFInfoPage /> */}
        <XREF />
      </div>
    );
  }
}

export default App;