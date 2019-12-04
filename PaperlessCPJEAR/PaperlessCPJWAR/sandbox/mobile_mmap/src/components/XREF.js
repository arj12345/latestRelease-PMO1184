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
            drawing: '' 
        };

        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.getCollaborationContext = this.getCollaborationContext.bind(this);
        this.jqGridTest = this.jqGridTest.bind(this);
        this.xrefDataReport = this.xrefDataReport.bind(this);
        // this.testBind = this.testBind.bind(this);
        this.fetchMyInfo = this.fetchMyInfo.bind(this);

    }

    xrefDataReport = () => {

        const jointNumber = 'Collaboration Context: ' + this.state.jointNumber;
        const part1 = 'Part 1: ' + this.state.part1;
        const part2 = 'Part 2: ' + this.state.part2;
        const drawing = 'Drawing: ' + this.state.drawing;

        // <Box component="span" m={1}>
        // <Button />
        // </Box>

        // return <Paper style={{ margin: '16px', padding: '8px' }}>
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

                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{drawing}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointNumber}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{part1}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{part2}</Typography>
                        <br/>
                        <br/>
                    </Grid>
                </div>
            </div>
        </Box>
    }


    fetchMyInfo(getRoutingPath) {
        // this.testBind();

        let self = this;
        
        axios.get(getRoutingPath)
        .then(function (response) {
            console.log(response);
                // self.jqGridTest(response.data);
                self.getCollaborationContext(response.data);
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

    getCollaborationContext(jd) {

        console.log("Inside Collaboration Context")
        
        console.log("My Data Length")
        console.log(jd.data.length)
        console.log("My Data Message")
        console.log(jd.message)

        // jd.weldProcs[i]


        const jointNum = jd.data[0]

        this.setState({ jointNumber: jd.data[0] })

    }



    handleChange(event) {
        this.setState({ xrefValue: event.target.value });
        // this.setState({ jointNumberX: event.target.value });
    }

    handleSubmit(event) {


        // this.setState({ xrefValue: event.target.value });
        // this.setState({ jointNumber: event.target.value });
        // this.setState({ drawing: event.target.value });
        // this.setState({ weldSpec: event.target.value });
        // this.setState({ part1: event.target.value });

        // const EDT_REST_BASE = isDev?'https://ebdtw-prd.ebnet.gdeb.com/rest':'/rest'
        // export const EDT_ERS_INFO = ers => `${EDT_REST_BASE}/ersso/${ers}`

        // const getRoutingPath = '/PPLSCPJ/getMMAPWorkorders/' + this.state.xrefValue;
        // const getRoutingPath = 'http://ah886223eb:7001/PPLSCPJ/getMMAPWorkorders/' + this.state.xrefValue;
        // const getRoutingPath = '/rest/ersso/' + this.state.xrefValue;
        const getRoutingPath = '/PPLSCPJ/getMMAPWorkorders/' + this.state.xrefValue;
        // const getRoutingPath = 'http://ah886223eb:8080/rest/ersso/' + this.state.xrefValue;
        // const getRoutingPath = 'https://ebdt.ebnet.gdeb.com:443/rest/ersso/routing/' + this.state.value;
        // const getRoutingPath = 'https://ebdt.ebnet.gdeb.com:443/rest/ersso/routing/' + this.state.value;
        // const url = 'https://ipde-mmap.ipde.gdeb.com:7082/MMAP/GetAllDB2MREFRecords';

        // console.log(getRoutingPath);

        this.fetchMyInfo(getRoutingPath);

        // const dataObject = JSON.parse(getRoutingPath)

        // console.log(dataObject)

        // var win = window.open(getRoutingPath, '_blank');

        // if (win) {
        //     win.focus();
        // } else {
        //     alert('Please allow popups for this site');
        // }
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
                    Find WORKORDER TEST
                </Button>

                <br />

                <TextField
                    required
                    id="outlined-required"
                    label="Work Order Required"
                    // defaultValue="31T7D"
                    margin="normal"
                    variant="outlined"
                    defaultValue={this.state.xrefValue}
                    onChange={this.handleChange}
                />

                <br />
    
                {/* <br />
                https://ebdt.ebnet.gdeb.com/rest_ejb/was.1/workorderbyxref/31T7D
                <br />
                https://ebdt.ebnet.gdeb.com/rest_ejb/was.1/ers/workorderdetaillistbywo/XK327980 */}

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
