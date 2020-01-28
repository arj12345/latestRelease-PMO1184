import React from 'react';
import Box from '@material-ui/core/Box';
import SideNav from "./SideNav";
import UserInfo from "./UserInfo";
import XREF from "./XREF";
import { Toolbar } from '@material-ui/core';

export default function FlexWrap({ firstName, lastName, jobTitle,  propsData, handleChange, handleSubmit, handleKeyDown }) {
  return (
    <div>
    <Toolbar>
        <SideNav />
      <Box>
        <UserInfo 
            firstName={firstName}
            lastName={lastName}
            jobTitle={jobTitle}
        />
        <XREF 
            propsData={propsData}
            handleChange={handleChange}
            handleKeyDown={handleKeyDown}
            handleSubmit={handleSubmit}
        />
      </Box>
    </Toolbar>

    </div>
  );
}
