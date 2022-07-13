
import React from 'react';
import { Typography } from "@material-ui/core";


function AttachmentReader({setAttachmentFilename, setAttachmentToInsert, setInsertAttachmentDisabled, setAttachmentFileType}) {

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
                const extension = file.name.split('.').pop().toLowerCase()
                setAttachmentFileType(extension)
                setAttachmentFilename(file.name)
                setAttachmentToInsert(fileReader.result)
                setInsertAttachmentDisabled(false)
            });
        }
    };

    return (
        <>
            <input style={{marginBottom:"1rem"}} type="file" multiple={false} onChange={e => handleFileChosen(e.target.files[0])} />
        </>
    );
}

export default AttachmentReader; 
