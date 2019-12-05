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
            xrefValue: '31T7D',
            jointNumber: ' ',
            weldSpec: '',
            part1: '',
            part2: '',
            drawing: ''
        };

        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.xrefDataReport = this.xrefDataReport.bind(this);
        this.fetchMyInfo = this.fetchMyInfo.bind(this);

    }

    xrefDataReport = () => {

        const jointNumber = 'Joint Number: ' + this.state.jointNumber;
        const weldSpec = 'Weld Spec: ' + this.state.weldSpec;
        const part1 = 'Part 1: ' + this.state.part1;
        const part2 = 'Part 2: ' + this.state.part2;
        const drawing = 'Drawing: ' + this.state.drawing;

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

                        <h5>Sample PROD XREFs:  31T7D, 31T72, 31T7F</h5>

                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{drawing}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{jointNumber}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{weldSpec}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{part1}</Typography>
                        <Typography variant="h6" align='left' style={{ display: 'block' }}>{part2}</Typography>
                        <br />
                        <br />
                    </Grid>
                </div>
            </div>
        </Box>
    }

    setXREFData = (jd) => {

        console.log(jd)

        const xrefT = jd.xref;
        const sequenceT = jd.sequence;
        const hullT = jd.hull;
        const drawingT = jd.drawing;
        const jointNum = jd.jointNum;

        this.setState({ jointNumber: jd.jointNum })
        this.setState({ drawing: jd.drawing })
        this.setState({ weldSpec: jd.Info.weldSpec })
        this.setState({ part1: jd.Info.part1 })
        this.setState({ part2: jd.Info.part2 })

        const weldProcSize = jd.weldProcs.length;

        let weldProcedures = '';

        console.log(weldProcSize)

        if (weldProcSize > 0) {
            for (i = 0; i < weldProcSize; i++) {
                console.log(weldProcedures);
                weldProcedures = weldProcedures + jd.weldProcs[i].wp_consum;
                console.log(weldProcedures);
            }
        }
    }

    fetchMyInfo(getRoutingPath) {

        let self = this;

        axios.get(getRoutingPath)
            .then(function (response) {
                self.setXREFData(response.data);
            })
            .catch(function (error) {
                console.log(error);
            });


    }

    handleChange(event) {
        this.setState({ xrefValue: event.target.value });
    }

    handleSubmit(event) {

        const getRoutingPath = '/rest/ersso/' + this.state.xrefValue;
        this.fetchMyInfo(getRoutingPath);
        event.preventDefault();
    }

    render() {

        return (
            <React.Fragment>

                <br />

                <Button onClick={this.handleSubmit} color="primary" variant="outlined" margin="-10px 10px" >
                    Find XREF
                </Button>

                <br />

                <TextField
                    required
                    id="outlined-required"
                    label="XREF Required"
                    // defaultValue="31T7D"
                    margin="normal"
                    variant="outlined"
                    defaultValue={this.state.xrefValue}
                    onChange={this.handleChange}
                />

                <br />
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
