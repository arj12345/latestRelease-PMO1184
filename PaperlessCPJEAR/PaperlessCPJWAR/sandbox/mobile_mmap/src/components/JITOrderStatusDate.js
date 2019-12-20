import Box from '@material-ui/core/Box';
import Button from '@material-ui/core/Button';
import Grid from '@material-ui/core/Grid';
import { makeStyles } from '@material-ui/core/styles';
import TextField from '@material-ui/core/TextField';
import Typography from '@material-ui/core/Typography';
import axios from 'axios';
import React, { Component } from 'react';


const useStyles = makeStyles(theme => ({
    button: {
        margin: theme.spacing(1),
    },
    input: {
        display: 'none',
    },
}));

let timeout = null;

class JITOrderStatusDate extends Component {

    constructor(props) {
        super(props);
        this.state = {
            orderDate: '2019-12-16',
            allJITOrderStatusDate: ''
        };

        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
        this.getAllJointHullRecords = this.getAllJointHullRecords.bind(this);
        this.jointHullsReport = this.jointHullsReport.bind(this);
        this.fetchMyInfo = this.fetchMyInfo.bind(this);
        this.runFind = this.runFind.bind(this);
        this.alertHello = this.alertHello.bind(this);

    }

    jointHullsReport = () => {

        console.log("INSIDE OF JOINT HULLS REPORT")

        const allJITOrderStatusDateOneTime = this.state.allJITOrderStatusDate;
        const jointHullsRecordsLength = allJITOrderStatusDateOneTime.length;

        // console.log("Report on All JOINT HULLS");
        // console.log(allJITOrderStatusDate);

        const jitOrders = [];

        // console.log("User Data Input:" + this.state.orderDate)
        // console.log("All Records Size:" + jointHullsRecordsLength)
        // console.log("REF USER INPUT:" + this.ref.orderDateInput);

        if (jointHullsRecordsLength > 0) {

            let newCounter = 0;
            
            for (var j = 0; j < jointHullsRecordsLength; j++) {

                const jitOrder = allJITOrderStatusDateOneTime[j];

                const activityCC = 'CC: ' + jitOrder.activityOrCC;
                const initializedTime = '  Init. Time: ' + jitOrder.initTime;
                const partNumber = '    Part #: ' + jitOrder.partNumber;
                const workOrder = jitOrder.order_nbr;
                const completedTime = jitOrder.completed_time;
                const comments = jitOrder.comments;

                if (completedTime) {
                    if (completedTime.startsWith(this.state.orderDate)) {
                        newCounter++;

                        jitOrders.push(newCounter + '.  ****** ' + workOrder + ' *******')
                        jitOrders.push(activityCC)
                        jitOrders.push(partNumber)
                        jitOrders.push(initializedTime)
                        jitOrders.push(comments)
                        jitOrders.push('------------------------------------------------------')
                    }
                }
                else if (workOrder) {
                    if (workOrder.startsWith(this.state.orderDate)) {
                        newCounter++;

                        jitOrders.push(newCounter + '.  ****** ' + workOrder + ' *******')
                        jitOrders.push(activityCC)
                        jitOrders.push(initializedTime)
                        jitOrders.push(partNumber)
                        jitOrders.push(comments)
                        jitOrders.push('------------------------------------------------------')
                    }
                }

            }
        }

        // console.log(jitOrders)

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
                        {this.listRecords(jitOrders)}
                        <br />
                    </Grid>
                </div>
            </div>
        </Box >
    }

    listRecords = (jointRecords) => {

        console.log(jointRecords.length);

        const listDisplay = [];

        if (jointRecords.length > 0) {
            for (var j = 0; j < jointRecords.length; j++) {
                listDisplay.push(<div><Typography variant="h6" align='left' style={{ display: 'block' }}>{jointRecords[j]}</Typography></div>)
            }
        }

        return listDisplay;
    }

    // getUsers = async () => {
    //     let res = await axios.get("https://reqres.in/api/users?page=1");
    //     let { data } = res.data;
    //     this.setState({ users: data });
    // };


    fetchMyInfo = (getRoutingPath) => {
        let self = this;

        axios.get(getRoutingPath)
            .then(function (response) {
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
        this.setState({ allJITOrderStatusDate: jd.data })
    }


    handleChange(event) {

                this.setState({ orderDate: event.target.value });


        // clearTimeout(this.timeout);

        // this.setState({ event });

        // this.timer = setTimeout(::this.triggerChange, WAIT_INTERVAL);

        // if(this.timeout) clearTimeout(this.timeout);
        // this.timeout = setTimeout(() => {
        // //   this.setState({
        // //      tag: event.target.value
        //      this.setState({ orderDate: event.target.value });
        // //   }) 
        // },2000);

        // console.log(".........." + timeout);
        // // console.log(event.target.value)
        // const textFieldValue = event.target.value;

        // // console.log(textFieldValue)
        
        // if (timeout) {  
        //     clearTimeout(timeout);
        // }
        // timeout = setTimeout(function() {this.alertHello(textFieldValue);}, 2000);
        // // timeout = setTimeout(this.alertHello(textFieldValue), 5000);

    }

    alertHello(textFieldValue){
        console.log("RUN FUNCTION AFTER DELAY")
        console.log(textFieldValue)  
        console.log("HELAJFLAJSFLJELFJ")
    }

    runFind(userEntry) {

        this.setState({ orderDate: userEntry});
        const getRoutingPath = '/PPLSCPJ/rest/getAllOrderStatus'
        this.fetchMyInfo(getRoutingPath);
        event.preventDefault();
    }

    handleSubmit(event) {

        // this.setState({ orderDate: event.target.value });
        const getRoutingPath = '/PPLSCPJ/rest/getAllOrderStatus'
        this.fetchMyInfo(getRoutingPath);

        <Typography component="h1" variant='h6' align="center" color="primary">
        <table id="jqGridSample"></table>
        <div id="jqGridSamplePager"></div>
        <div>
            {this.jointHullsReport()}
        </div>
    </Typography>

        event.preventDefault();
    }


    render() {

        return (
            <React.Fragment>

                <br />
                <br />


                <Typography component="h1" variant='h5' align="center" color="primary" gutterBottom>
                    {/* Use the backend MMAP WebService - getAllOrderStatus */}
                </Typography>

                <Button onClick={this.handleSubmit} color="primary" variant="outlined" margin="-10px 10px" >
                    Find JIT Order by Order/CC/Completed Date
                </Button>
                <br />

                {/* <TextSearch /> */}

                <TextField
                    required
                    id="outlined-required"
                    label="Order/CC/Date Required"
                    // defaultValue="31T7D"
                    margin="normal"
                    variant="outlined"
                    // inputRef={this.state.orderDate}
                    // defaultValue={this.state.orderDate}
                    // ref="orderDateInput"
                    // inputProps={this.state.orderDate}
                    onChange={this.handleChange}
                />

                <br />

                <br />

                {/* <Typography component="h1" variant='h6' align="center" color="primary">
                    <table id="jqGridSample"></table>
                    <div id="jqGridSamplePager"></div>
                    <div>
                        {this.jointHullsReport()}
                    </div>
                </Typography> */}
            </React.Fragment>

        );
    }
}

export default JITOrderStatusDate;
