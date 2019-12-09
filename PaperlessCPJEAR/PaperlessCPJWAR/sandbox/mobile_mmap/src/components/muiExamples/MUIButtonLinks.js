import React, { Component } from 'react';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles(theme => ({
  button: {
    margin: theme.spacing(19),
  },
  input: {
    display: 'none',
  },
}));

class MUIButtonLinks extends Component {

  constructor(props) {
    super(props);
    this.state = { value: '' };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);

  }



  handleChange(event) {
    this.setState({ value: event.target.value });
  }



  handleSubmit(event) {
    alert('A name was submitted: ' + this.state.value);

    // function showSummaryManualReport(){

    var xrefURL = 'https://ebdtw-prd.ebnet.gdeb.com/rest/ersso/' + this.state.value;

    var win = window.open(xrefURL, '_blank');

    if (win) {
      win.focus();
    } else {
      alert('Please allow popups for this site');
    }
    // };

    // <a href="https://www.google.com/" target="_blank">google.com</a>
    //  <a href="https://ebdtw-prd.ebnet.gdeb.com/rest/ersso/31T7D" target="_blank" /a> 
    event.preventDefault();
  }

  openTypographyAPI = (e) => {
    var win = window.open('https://material-ui.com/components/typography/', '_blank');

    if (win) {
      win.focus();
    } else {
      alert('Please allow popups for this site');
    }
  }

  openButtonAPI = (e) => {
    const win = window.open('https://material-ui.com/api/button/', '_blank');

    if (win) {
      win.focus();
    } else {
      alert('Please allow popups for this site');
    }
  }

  openGoogle = (e) => {
    var win = window.open('https://www.google.com', '_blank');

    if (win) {
      win.focus();
    } else {
      alert('Please allow popups for this site');
    }
  }

  openEBHomePage = (e) => {
    const win = window.open('https://homeport.ecms.gdeb.com/Pages/default.aspx', '_blank');

    if (win) {
      win.focus();
    } else {
      alert('Please allow popups for this site');
    }
  }



  render() {

    return (
      <React.Fragment>
        <Typography component="buttonsLink1" variant="h5" align="center" color="primary" gutterTop>
          Click Buttons to go to links
      </Typography>
        <br />
        <br />

        <Button variant="contained" color="secondary" onClick={this.openEBHomePage}>
          EB HomePort
        </Button>
        <Button variant="contained" color="default" onClick={this.openTypographyAPI}>
          Typography API
        </Button>
        <Button variant="contained" color="secondary" onClick={this.openButtonAPI}>
          Button API (Material-UI)
        </Button>

        <Button variant="contained" color="primary" onClick={this.openGoogle}>
          Google
        </Button>


      </React.Fragment>

    );
  }
}

export default MUIButtonLinks;
