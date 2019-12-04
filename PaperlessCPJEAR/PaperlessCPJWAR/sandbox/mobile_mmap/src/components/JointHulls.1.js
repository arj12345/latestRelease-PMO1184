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
            xrefValue: 'KU300014',
            jointNumber: ' ',
            part1: '',
            part2: '',
            drawing: '',
            allJointHulls: ''
        };

        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.getCollaborationContext = this.getAllJointHullRecords.bind(this);
        this.jqGridTest = this.jqGridTest.bind(this);
        this.xrefDataReport = this.xrefDataReport.bind(this);
        // this.testBind = this.testBind.bind(this);
        this.fetchMyInfo = this.fetchMyInfo.bind(this);

    }

    xrefDataReport = () => {

        const allJointHulls = this.state.allJointHulls;

        console.log("Report on All JOINT HULLS");
        console.log(allJointHulls);

        const jointHullsRecordsLength = allJointHulls.length;

        console.log("Lenght " + jointHullsRecordsLength)

        const jointRecords = [];
        
        if (jointHullsRecordsLength > 0) {
            for (var j = 0; j < jointHullsRecordsLength; j++) {

                console.log(j);

                const jointRecord = allJointHulls[j];

                console.log(jointRecord.hullNum);
                console.log(jointRecord.hullCode);
                console.log(jointRecord.csa);
                console.log(jointRecord.shipyard);

                const hullNumberR = 'Hull Number: ' + jointRecord.hullNum;
                const hullCodeR = '    Hull Code: ' + jointRecord.hullCode;
                const csaR = '    CSA: ' + jointRecord.csa;
                const shipYardR = '    ShipYard: ' + jointRecord.shipyard;

                jointRecords.push('Record: ' + j + '  ' + hullNumberR + hullCodeR + csaR + shipYardR)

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

                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[0]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[1]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[2]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[3]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[4]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[5]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[6]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[7]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[8]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[9]}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[10]}</Typography>

                        {/* <Typography variant="h6" align='left' style={{ display: 'block' }}>{shipYardR}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{hullNumberR}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{hullCodeR}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{csaR}</Typography> */}
                        <br />
                        <br />
                    </Grid>
                </div>
            </div>
        </Box>


    }


    fetchMyInfo(getRoutingPath) {
        let self = this;

        axios.get(getRoutingPath)
            .then(function (response) {
                // console.log(response.data);
                // self.jqGridTest(response.data);
                self.getAllJointHullRecords(response.data);
            })
            .catch(function (error) {
                console.log(error);
            });


    }

    testBind() {
        console.log("Hello TEST BIND")
    }

    jqGridTest(jd) {

        // console.log(jd)

        console.log(jd.length)



        const xrefT = jd.xref;
        const sequenceT = jd.sequence;
        const hullT = jd.hull;
        const drawingT = jd.drawing;
        const jointNum = jd[0]

        this.setState({ jointNumber: jd[0] })
        this.setState({ drawing: jd.drawing })
        this.setState({ part1: jd.Info.part1 })
        this.setState({ part2: jd.Info.part2 })

        // this.state.jointNumber = jointNum;

        const weldProcSize = jd.weldProcs.length;

        let weldProcedures = '';

        console.log(weldProcSize)

        if (weldProcSize > 0) {
            for (i = 0; i < weldProcSize; i++) {

                console.log(weldProcedures);
                weldProcedures = weldProcedures + jd.weldProcs[i].wp_consum;
                console.log(weldProcedures);
                // const weldProcs = jd.weldProcs[i].wp_consum;
                // const weldProcs2 = jd.weldProcs[i].wp_consum;
            }
        }

        jQuery("#jqGridSample").jqGrid({
            datatype: "local",
            height: 250,
            colNames: ['XREF', 'Sequence', 'Hull', 'Drawing', 'Joint Number', 'WP Size', 'Weld Procs'],
            colModel: [
                { name: 'xref', index: 'xref', width: 100 },
                { name: 'sequence', index: 'sequence', width: 100 },
                { name: 'hull', index: 'hull', width: 100 },
                { name: 'drawing', index: 'drawing', width: 100 },
                { name: 'jointNumber', index: 'jointNumber', width: 100 },
                { name: 'wpSize', index: 'wpSize', width: 50 },
                { name: 'weldProcedures', index: 'weldProcedures', width: 400 }

            ],
            multiselect: false,
            caption: "XREF Table Data"
        });
        var mydata = [
            {
                xref: xrefT,
                sequence: sequenceT,
                hull: hullT,
                drawing: drawingT,
                jointNumber: jointNum,
                wpSize: weldProcSize,
                weldProcedures: weldProcedures
            }
        ];

        for (var i = 0; i <= mydata.length; i++)
            jQuery("#jqGridSample").jqGrid('addRowData', i + 1, mydata[i]);
    }

    getAllJointHullRecords(jd) {

        // console.log(jd.data.length)

        const jointHullsRecordsLength = jd.data.length;

        this.setState({ allJointHulls: jd.data })

        // if (jointHullsRecordsLength > 0) {
        //     for (var j = 0; j < jointHullsRecordsLength; j++) {

        //         console.log(j);
        //         console.log("Data j");

        //         const jointRecord = jd.data[j];

        //         console.log(jointRecord.hullNum);
        //         console.log(jointRecord.hullCode);
        //         console.log(jointRecord.csa);
        //         console.log(jointRecord.shipyard);

        //     }
        // }
    }



    handleChange(event) {
        this.setState({ xrefValue: event.target.value });
        // this.setState({ jointNumberX: event.target.value });
    }

    handleSubmit(event) {

        const getRoutingPath = '/PPLSCPJ/getAllJointHulls'

        this.fetchMyInfo(getRoutingPath);

        event.preventDefault();
    }


    render() {

        return (
            <React.Fragment>

                {/* <Typography component="h1" variant='h6' align="center" color="primary">
                    *******************************************************
            </Typography> */}
                {/* <Typography component="h1" variant='h5' align="center" color="primary" gutterBottom>
                    Find Routings using XREF
                </Typography> */}


                <Button onClick={this.handleSubmit} color="primary" variant="outlined" margin="-10px 10px" >
                    Get ALL Joint Hulls
                </Button>

                <br />

                {/* <TextField
                    required
                    id="outlined-required"
                    label="Work Order Required"
                    // defaultValue="31T7D"
                    margin="normal"
                    variant="outlined"
                    defaultValue={this.state.xrefValue}
                    onChange={this.handleChange}
                />

                <br /> */}

                <Typography component="h1" variant='h6' align="center" color="primary">
                    <table id="jqGridSample"></table>
                    <div id="jqGridSamplePager"></div>
                    <div>
                        {this.xrefDataReport()}
                    </div>
                </Typography>
            </React.Fragment>

        );
    }
}

export default XREF;
