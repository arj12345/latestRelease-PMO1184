import React from "react";
import "./UserInfo.css";

export default function UserInfo({ firstName, lastName, jobTitle }) {
  return (
    <>
      <div className="userInfoSignOnStyle">
        Hi, {firstName} {lastName} ( {jobTitle} )
      </div>
    </>
  );
}
