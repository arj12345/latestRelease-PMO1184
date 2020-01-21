import IconButton from "@material-ui/core/IconButton";
import InputBase from "@material-ui/core/InputBase";
import Paper from "@material-ui/core/Paper";
import SearchIcon from "@material-ui/icons/Search";
import React, { Component } from "react";

export class DashboardXREF extends Component {
  render() {
    const { propsData, classes } = this.props;

    return (
      <React.Fragment>
        <Paper component="form" className={classes.rootSxREF}>
          <InputBase
            className={classes.inputSXREF}
            placeholder=" Search XREF"
            inputProps={{ "aria-label": "Search XREF" }}
            defaultValue={propsData.propsData.xref}
            onChange={propsData.handleChange}
          />
          <IconButton
            type="submit"
            onClick={propsData.handleSubmit}
            className={classes.iconButton}
            aria-label="search"
          >
            <SearchIcon />
          </IconButton>
        </Paper>
      </React.Fragment>
    );
  }
}

export default DashboardXREF;
