import FormControl from "@material-ui/core/FormControl";
import IconButton from "@material-ui/core/IconButton";
import InputAdornment from "@material-ui/core/InputAdornment";
import InputLabel from "@material-ui/core/InputLabel";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import SearchIcon from "@material-ui/icons/Search";
import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const Style = styled.a`
  // font-family: Roboto;
  // background: white;
`;

// const Style = styled.a`
//   /* width: 500; */
//   /* height: 100%; */
//   /* font-size: 77px; */
//   font-family: Roboto;
//   /* margin: auto; */
//   background: lightskyblue;
//   padding-top: "20px";
//   margin-top: "200px";
//   margin-bottom: "20px";
//   /* align-content: center; */
// `;

const XREF = ({ propsData, handleChange, handleSubmit, handleKeyDown }) => {
  return (
    <>
      
    <Style>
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
                <Link to="/Dashboard">
                  <SearchIcon />
                </Link>
              </IconButton>
            </InputAdornment>
          }
          labelWidth={100}
          />
      </FormControl>
          </Style>
    </>
  );
};

export default XREF;
