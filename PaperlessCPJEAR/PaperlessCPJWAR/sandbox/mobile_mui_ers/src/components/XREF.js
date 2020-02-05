import FormControl from "@material-ui/core/FormControl";
import IconButton from "@material-ui/core/IconButton";
import InputAdornment from "@material-ui/core/InputAdornment";
import InputLabel from "@material-ui/core/InputLabel";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import SearchIcon from "@material-ui/icons/Search";
import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const Style = styled.div`
  font-family: Roboto;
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
      <FormControl variant="outlined" >
        <InputLabel style={{ color: "white"}}>XREF</InputLabel>
        <OutlinedInput
          id="outlined-start-adornment"
          style={{ color: "white"}}
          value={propsData.xref}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          style={{ color: "white"}}
          endAdornment={
            <InputAdornment position="end" style={{ color: "white"}}>
              <IconButton edge="end" onClick={handleSubmit} style={{ color: "white"}}>
                <Link to="/Dashboard">
                  <SearchIcon style={{ color: "white"}}/>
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
