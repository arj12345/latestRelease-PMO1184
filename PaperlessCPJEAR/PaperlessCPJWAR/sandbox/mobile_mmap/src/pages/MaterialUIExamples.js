import React, { Component } from 'react';
import Typography from '@material-ui/core/Typography';
import Button from '@material-ui/core/Button';
import { makeStyles } from '@material-ui/core/styles';
import MUIButtons from './../components/muiExamples/MUIButtons';
import MUIButtonLinks from '../components/muiExamples/MUIButtonLinks';
import MUICheckboxes from './../components/muiExamples/MUICheckboxes';

const useStyles = makeStyles(theme => ({
    button: {
        margin: theme.spacing(1),
    },
    input: {
        display: 'none',
    },
}));

class MaterialUIExamples extends Component {

    constructor(props) {
        super(props);
        this.state = {
        };
    }

    render() {

        return (
            <React.Fragment>

                <br />
                <br />
                <MUIButtons />
                <br />
                <br />
                <MUIButtonLinks />
                <br />
                <br />
                <br />
                <br />
                <MUICheckboxes />
            </React.Fragment>

        );
    }
}

export default MaterialUIExamples;
