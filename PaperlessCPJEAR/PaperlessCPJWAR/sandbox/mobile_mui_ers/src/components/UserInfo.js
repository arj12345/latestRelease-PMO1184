import React, { Component } from 'react';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import Grid from '@material-ui/core/Grid';
import { makeStyles } from '@material-ui/core/styles';
import axios from 'axios';
import SideScrollNavPersistent from "./SideScrollNavPersistent"
import { Toolbar } from '@material-ui/core';

const useStyles = makeStyles(theme => ({
    button: {
        margin: theme.spacing(1),
    },
    input: {
        display: 'none',
    },
}));

class UserInfo extends Component {

    constructor(props) {
        super(props);
        this.state = {
            userInfoResponse: null,
            firstName: '',
            lastName: '',
            badge: '',
            jobTitle: '',
            userID: ''
        };

        this.userDataReport = this.userDataReport.bind(this);
        this.fetchMyInfo = this.fetchMyInfo.bind(this);

    }

    userDataReport = () => {

        const firstName = this.state.firstName;

        return <Paper style={{ margin: '16px', padding: '8px' }}>
            {/* <Typography variant="h4" style={{display:'block', marginBottom:'8px', textAlign:'center'}}><UserName ntID={this.props.username}/>'s Report</Typography> */}
            <Typography variant="h4" style={{ display: 'block', marginBottom: '8px', textAlign: 'center' }}></Typography>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                <div style={{ flexGrow: '1', display: 'inline-block' }}>


                    <Typography variant="h6" align='left' style={{ display: 'block' }}>Hi, {firstName}        {this.state.lastName}    ({this.state.jobTitle})</Typography>
                </div>
            </div>
        </Paper>
    }

    setUserInformation(json) {
        console.log(json)

        this.setState({ userInfoResponse: json })
        this.setState({ firstName: json.givenname })
        this.setState({ lastName: json.surname })
        this.setState({ badge: json.badge })
        this.setState({ jobTitle: json.title })
        this.setState({ userID: json.userid })
    }

    fetchMyInfo() {

        const userInformation = '/rest_ejb/was.1/user/personInfo'

        let self = this;

        if (this.state.userInfoResponse == undefined) {

            axios.get(userInformation)
                .then(function (response) {
                    self.setUserInformation(response.data);

                })
                .catch(function (error) {
                    console.log(error);
                });
        }

    }

    render() {
        return (
            <React.Fragment>
                {/* <Toolbar>
                <SideScrollNavPersistent /> */}
                {this.fetchMyInfo()}
                {this.userDataReport()}
                {/* </Toolbar> */}
            </React.Fragment>

        );
    }
}

export default UserInfo;
