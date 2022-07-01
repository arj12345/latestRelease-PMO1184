
import React from 'react';
import { Typography } from "@material-ui/core";


function AttachmentReader({setAttachmentFilename, setAttachmentToInsert, setInsertAttachmentDisabled}) {

    let fileReader

    // // On file select (from the pop up) 
    // const handleFileRead = (e) => {
    //     window.localStorage.setItem('fileLoaded', fileReader.result);
    // };

    const handleFileChosen = (file) => {
        if (file !== null) {
            fileReader = new FileReader();
            //fileReader.onload = handleFileRead;
            //fileReader.readAsText(file);
            fileReader.readAsDataURL(file)

            fileReader.addEventListener("load", function () {

                setAttachmentFilename(file.name)
                setAttachmentToInsert(fileReader.result)
                setInsertAttachmentDisabled(false)
            });
        }
    };

    return (
        <>
            <input style={{marginBottom:"1rem"}} type="file" accept=".pdf, image/*" multiple={false} onChange={e => handleFileChosen(e.target.files[0])} />
        </>
    );
}

export default AttachmentReader; 
