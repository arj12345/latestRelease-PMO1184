
import React from 'react';
import { Typography } from "@material-ui/core";


function AttachmentReader(props) {

    let fileReader

    // On file select (from the pop up) 
    const handleFileRead = (e) => {
        window.localStorage.setItem('fileLoaded', fileReader.result);
    };

    const handleFileChosen = (file) => {
        if (file !== null) {
            fileReader = new FileReader();
            fileReader.onload = handleFileRead;
            fileReader.readAsText(file);
        }
    };

    return (
        <>
            <input type="file" accept=".pdf" multiple={false} onChange={e => handleFileChosen(e.target.files[0])} />
        </>
    );
}

export default AttachmentReader; 
