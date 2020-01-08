import React, { Component } from 'react';
import './App.css';
import MERSNavBar from './components/MERSNavBar';
import XREFInfoPage from './pages/XREFInfoPage';
import XREF from './components/XREF';
import MainXREFPage from './pages/MainXREFPage';
import TitleBar from './components/TitleBar';

class App extends React.Component {
  render() {

    return (
      <div className="App">
        <MERSNavBar />
        {/* <TitleBar title="Nguyen's Information Bar"/> */}

        {/* <XREFInfoPage /> */}
        {/* <MainXREFPage /> */}
        <XREF />
      </div>
    );
  }
}

export default App;