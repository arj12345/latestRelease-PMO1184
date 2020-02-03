import React from "react";
import styled from "styled-components";

const UserInfoStyle = styled.a`
  font-family: Roboto;
  font-size: 24px;
  font-weight: 500;
`;

const UserInfo = ({ firstName, lastName, jobTitle }) => {
  return (
    <>
      <UserInfoStyle>
        Welcome, {firstName} {lastName} ( {jobTitle} )
      </UserInfoStyle>
    </>
  );
};

export default UserInfo;
