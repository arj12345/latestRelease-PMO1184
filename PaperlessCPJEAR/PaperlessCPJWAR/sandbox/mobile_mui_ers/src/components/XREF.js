import FormControl from "@material-ui/core/FormControl";
import IconButton from "@material-ui/core/IconButton";
import InputAdornment from "@material-ui/core/InputAdornment";
import InputLabel from "@material-ui/core/InputLabel";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import SearchIcon from "@material-ui/icons/Search";
import React from "react";
import styled from "styled-components";
import { useHistory } from "react-router-dom";
import { MuiThemeProvider, createMuiTheme } from "@material-ui/core/styles";

const theme = createMuiTheme({});

//Used to link to handleSubmit call on XREF search for Search ICON mouse click
const HOMEPAGE_XREF_SEARCH_ID = "HomeXREFSearchIconID";

const Style = styled.div`
  font-family: Roboto;
  // background: white;
`;

theme.overrides = {
  MuiOutlinedInput: {
    root: {
      "&$focused $notchedOutline": {
        borderColor: "#3498db",
        borderWidth: 1
      }
    }
  }
};

const XREF = ({ handleChange }) => {
  const history = useHistory();

  const handleSearchClick = event => {
    const xrefValue = document.getElementById(HOMEPAGE_XREF_SEARCH_ID).value;

    // console.log("MouseClick Search ICON clicked on.  XREF value passed=" + xrefValue);

    xrefValue ? history.push("/Mobile_ERS/?record=" + xrefValue) : console.log("XREF value is undefined")
  };

  const handleEnterKeyPress = event => {
    if (event.keyCode === 13) {
      //13 is the keyboard entry code for ENTER
      // console.log("Enter Key Pressed, value passed=" + event.target.value);

      history.push("/Mobile_ERS/?record=" + event.target.value);
    }
  };

  return (
    <>
      <MuiThemeProvider theme={theme}>
        <Style>
          <FormControl variant="outlined">
            <InputLabel style={{ color: "white" }}>XREF</InputLabel>
            <OutlinedInput
              id={HOMEPAGE_XREF_SEARCH_ID}
              style={{ color: "white" }}
              onChange={handleChange}
              onKeyDown={handleEnterKeyPress}
              endAdornment={
                <InputAdornment position="end" style={{ color: "white" }}>
                  <IconButton
                    edge="end"
                    onClick={handleSearchClick}
                    style={{ color: "white" }}
                  >
                    <SearchIcon
                      id={HOMEPAGE_XREF_SEARCH_ID}
                      style={{ color: "white" }}
                    />
                  </IconButton>
                </InputAdornment>
              }
              inputProps={{ style: { textTransform: "uppercase" }, maxLength: 5 }}
            />
          </FormControl>
        </Style>
      </MuiThemeProvider>
    </>
  );
};

export default XREF;
