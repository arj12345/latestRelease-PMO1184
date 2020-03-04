import FormControl from "@material-ui/core/FormControl";
import IconButton from "@material-ui/core/IconButton";
import InputAdornment from "@material-ui/core/InputAdornment";
import InputLabel from "@material-ui/core/InputLabel";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import SearchIcon from "@material-ui/icons/Search";
import React from "react";
import styled from "styled-components";
import { HOMEPAGE_XREF_SEARCH_ID } from "../Constants";

const Style = styled.div`
  font-family: Roboto;
  // background: white;
`;

const XREF = ({ handleChange, handleXREFAction }) => {
  return (
    <>
      <Style>
        <FormControl variant="outlined">
          <InputLabel style={{ color: "white" }}>XREF</InputLabel>
          <OutlinedInput
            style={{ color: "white" }}
            onChange={handleChange}
            onKeyDown={handleXREFAction}
            // defaultValue={"Test Default XREF"}
            endAdornment={
              <InputAdornment position="end" style={{ color: "white" }}>
                <IconButton
                  edge="end"
                  onClick={handleXREFAction}
                  style={{ color: "white" }}
                >
                  <SearchIcon
                    id={HOMEPAGE_XREF_SEARCH_ID}
                    style={{ color: "white" }}
                  />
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
