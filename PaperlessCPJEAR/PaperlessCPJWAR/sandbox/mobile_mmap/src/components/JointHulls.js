import React, { Component } from 'react';
import Paper from '@material-ui/core/Paper';
import Box from '@material-ui/core/Box';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import Grid from '@material-ui/core/Grid';
import { makeStyles } from '@material-ui/core/styles';
import axios from 'axios';


const useStyles = makeStyles(theme => ({
    button: {
        margin: theme.spacing(1),
    },
    input: {
        display: 'none',
    },
}));

class XREF extends Component {

    constructor(props) {
        super(props);
        this.state = {
            allJointHulls: ''
        };

        this.handleSubmit = this.handleSubmit.bind(this);
        this.getAllJointHullRecords = this.getAllJointHullRecords.bind(this);
        this.jointHullsReport = this.jointHullsReport.bind(this);
        this.fetchMyInfo = this.fetchMyInfo.bind(this);

    }

    jointHullsReport = () => {

        const allJointHulls = this.state.allJointHulls;
        const jointHullsRecordsLength = allJointHulls.length;

        console.log("Report on All JOINT HULLS");
        console.log(allJointHulls);

        const jointRecords = [];

        if (jointHullsRecordsLength > 0) {
            for (var j = 0; j < jointHullsRecordsLength; j++) {

                const jointRecord = allJointHulls[j];

                // console.log(jointRecord.hullNum);
                // console.log(jointRecord.hullCode);
                // console.log(jointRecord.csa);
                // console.log(jointRecord.shipyard);

                const hullNumberR = 'Hull Number: ' + jointRecord.hullNum;
                const hullCodeR = '    Hull Code: ' + jointRecord.hullCode;
                const csaR = '    CSA: ' + jointRecord.csa;
                const shipYardR = '    ShipYard: ' + jointRecord.shipyard;

                const counter = j+1;

                jointRecords.push('Record: ' + counter + '  ' + hullNumberR + hullCodeR + csaR + shipYardR)

            }
        }

        console.log(jointRecords)

        return <Box component="span" m={1}>
            {/* <Typography variant="h4" style={{display:'block', marginBottom:'8px', textAlign:'center'}}><UserName ntID={this.props.username}/>'s Report</Typography> */}
            {/* <Typography variant="h4" style={{ display: 'block', marginBottom: '12px', textAlign: 'center' }}></Typography> */}
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                <div style={{ flexGrow: '1', display: 'inline-block' }}>
                    <Grid
                        container
                        spacing={10}
                        direction="column"
                        justify="center"
                        alignItems="center"
                    >
                        <br />
                        {this.listRecords(jointRecords)}
                        <br />
                    </Grid>
                </div>
            </div>
        </Box>
    }

    listRecords = (jointRecords) => {

        console.log("Inside List Records");
        console.log(jointRecords.length);

        const listDisplay = [];

        if (jointRecords.length > 0) {
            for (var j = 0; j < jointRecords.length; j++) {
                listDisplay.push(<div><Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[j]}</Typography></div>)
            }
        }

        return listDisplay;
    }


    fetchMyInfo(getRoutingPath) {
        let self = this;

        axios.get(getRoutingPath)
            .then(function (response) {
                // console.log(response.data);
                self.getAllJointHullRecords(response.data);
            })
            .catch(function (error) {

                if (error.response) {
                    // console.log(error.response);
                    self.showAlert(error)

                }
            });

    }

    showAlert = (error) => {
        window.alert(error);

    }

    getAllJointHullRecords(jd) {
        this.setState({ allJointHulls: jd.data })
    }

    handleSubmit(event) {
        const getRoutingPath = '/PPLSCPJ/getAllJointHulls'
        this.fetchMyInfo(getRoutingPath);
        event.preventDefault();
    }


    render() {

        return (
            <React.Fragment>

                <br />

                <Typography component="h1" variant='h5' align="center" color="primary" gutterBottom>
                    Use the backend MMAP WebService - getAllJointHulls
                </Typography>

                <Button onClick={this.handleSubmit} color="primary" variant="outlined" margin="-10px 10px" >
                    Get all Joint Hulls
                </Button>

                <br />

                <Typography component="h1" variant='h6' align="center" color="primary">
                    <table id="jqGridSample"></table>
                    <div id="jqGridSamplePager"></div>
                    <div>
                        {this.jointHullsReport()}
                    </div>
                </Typography>
            </React.Fragment>

        );
    }
}

export default XREF;
