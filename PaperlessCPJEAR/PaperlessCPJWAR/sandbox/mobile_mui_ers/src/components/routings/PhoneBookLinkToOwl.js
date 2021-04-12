import IconButton from "@material-ui/core/IconButton";
import ImportContactsIcon from '@material-ui/icons/ImportContacts';
import React, { useState } from "react";

const PhoneBookLinkToOwl = ({
}) => {

  const handleClickOpen = () => {
    var win = window.open("https://ebdtw-prd.ebnet.gdeb.com/OWL/Phonebook", "_blank");

    if (win) {
      win.focus();
    } else {
      alert("Unable to Open up EB Phonebook.  URL might have changed or server is down.  Try again later.");
    }
  };

  return (
    <>
      <IconButton component="span" onClick={handleClickOpen}>
        <ImportContactsIcon />
      </IconButton>
    </>
  );
};

export default PhoneBookLinkToOwl;
