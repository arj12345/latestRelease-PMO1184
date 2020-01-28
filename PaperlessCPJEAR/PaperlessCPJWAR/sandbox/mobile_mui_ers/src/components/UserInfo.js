import React from "react";
import SideNav from "./SideNav";
import { Toolbar } from "@material-ui/core";
import "./UserInfo.css"

export default function UserInfo({ firstName, lastName, jobTitle }) {
  return (
    <>
      {/* <Toolbar>
        <SideNav /> */}
        <div className="userInfoSignOnStyle">
          Hi, {firstName} {lastName} ( {jobTitle} )
        </div>
      {/* </Toolbar> */}
    </>
  );
}
