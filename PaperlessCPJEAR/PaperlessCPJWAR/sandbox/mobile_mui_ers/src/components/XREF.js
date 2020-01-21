import FormControl from "@material-ui/core/FormControl";
import IconButton from "@material-ui/core/IconButton";
import InputAdornment from "@material-ui/core/InputAdornment";
import InputLabel from "@material-ui/core/InputLabel";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import SearchIcon from "@material-ui/icons/Search";
import React, { Component } from "react";
import Comments from "../pages/Comments";
import InformationPage from "../pages/InformationPage";

class XREF extends Component {
  render() {
    const { propsData, handleChange, handleSubmit, handleKeyDown } = this.props;

    // console.log(propsData)

    if (propsData.showXREFSearch) {
      return (
        <React.Fragment>
          <FormControl variant="outlined">
            <InputLabel htmlFor="outlined-start-adornment">XREF</InputLabel>
            <OutlinedInput
              id="outlined-start-adornment"
              value={propsData.xref}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton edge="end" onClick={handleSubmit}>
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              }
              labelWidth={70}
            />
          </FormControl>
          <InformationPage propsData={propsData} />

          <Comments
            comments={propsData.commentsSection}
            commentEntry={propsData.commentEntry}
            xref={propsData.xref}
          />
        </React.Fragment>
      );
    } else {
      return (
        <React.Fragment>
          <InformationPage propsData={propsData} />
          <Comments
            comments={propsData.commentsSection}
            commentEntry={propsData.commentEntry}
            xref={propsData.xref}
          />
        </React.Fragment>
      );
    }
  }
}

// XREF.propTypes = {
//   classes: PropTypes.object.isRequired
// };

export default XREF;
