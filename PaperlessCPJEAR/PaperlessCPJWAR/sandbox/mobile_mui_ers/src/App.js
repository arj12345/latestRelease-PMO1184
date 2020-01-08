import React from 'react';
import './App.css';
import MERSNavBar from './components/MERSNavBar';
import XREF from './components/XREF';

class App extends React.Component {
  render() {

    return (
      <div className="App">
        <MERSNavBar />
        <XREF />
      </div>
    );
  }
}

export default App;