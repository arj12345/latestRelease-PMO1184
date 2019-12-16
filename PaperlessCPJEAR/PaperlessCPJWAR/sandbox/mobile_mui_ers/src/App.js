import React, { Component } from 'react';
import './App.css';
import MERSNavBar from './components/MERSNavBar';
import XREFInfoPage from './pages/XREFInfoPage';

class App extends React.Component {
  render() {

    return (
      <div className="App">
        <MERSNavBar />
        <XREFInfoPage />
      </div>
    );
  }
}

export default App;