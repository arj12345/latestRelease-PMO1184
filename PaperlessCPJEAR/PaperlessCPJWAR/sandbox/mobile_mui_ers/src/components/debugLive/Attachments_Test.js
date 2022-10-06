import Button from "@material-ui/core/Button";
import { Container, Box } from "@material-ui/core/";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Grid from "@material-ui/core/Grid";
import Paper from "@material-ui/core/Paper";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import React, { useState, useEffect } from "react";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import CustomButtonDebugLive from "./CustomButtonDebugLive";
import ClickableImage from "../pmi/ClickableImage";
import PMIViewsDisplay from "../pmi/PMIViewsDisplay";
import PMIServices from "../pmi/PMIServices";
import { EBDT_BASE, CREDS_ERS, CREDS_LOCAL, MOBILE_ERS_BASE, PMI_CONFIG } from "../../Constants";
import AttachmentReader from "../attachments/AttachmentReader";
import axios from "axios";

const useStyles = makeStyles(theme => ({
    cssOutlinedInput: {
        "&$cssFocused $notchedOutline": {
            borderColor: "#3498db !important"
        }
    },
    cssFocused: {},
    notchedOutline: {
        borderWidth: "1px"
    },
    cssLabel: {
        "&$cssFocused": { color: "#3498db !important" }
    },
    buttonColor: {
        color: "#3498db !important"
    },
    insertButtonColor: {
        color: "white",
        backgroundColor: "#3498db !important"
    }
}));


const Attachments_Test = () => {
    const classes = useStyles();
    const [open, setOpen] = useState(false);
    const [attachmentToInsert, setAttachmentToInsert] = useState(null);
    const [attachment, setAttachment] = useState(null);
    const [insertAttachmentDisabled, setInsertAttachmentDisabled] = useState(true)
    const [attachmentFilename, setAttachmentFilename] = useState("")
    const [titleInput, setTitleInput] = useState("")
    const [attachmentFileType, setAttachmentFileType] = useState("")

    const handleClickOpen = () => {
        setAttachmentToInsert(null)
        setInsertAttachmentDisabled(true)
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const testInsertAttachmentService = () => {
    
        if(attachmentToInsert){
            const btoaString = btoa(attachmentToInsert)
        
            console.log("BTOA")
            console.log(btoaString)
        
            const payloadAttachment = {
            id: {
                xrefId: "TEST2",
                attachmentId: 1
            },
            xrefSeq: "01",
            routingType: "FIT",
            processType: "P2",
            attachmentTitle: "UnitTestAttachment",
            attachmentFilename: "TEST.PNG",
            attachment: btoaString,
            attachmentType: null,
            badge: "153226",
            createdTime: null,
            securityType: null,
            attachmentComment: "TEST COMMENT",
            username: "cluzzi",
            status: "ACTIVE",
            modifiedBadge: null,
            modifiedComment: null,
            modifiedTime: null
            };
        
            const url = "/Mobile_ERS/rest/insertAttachment";
        
            return axios
            .post(url, payloadAttachment)
            .then(response => {
                notify(response.data.message, SUCCESS);
                console.log(response.data);
            })
            .catch(e => {
                console.log(e);
            });
            }
      }


      const testDeleteAttachmentService = () =>{
            const payloadDeleteAttachment = {
                xrefId: "TEST2",
                attachmentId: 1,
                modifiedBadge: "153226",
                modifiedComment: "TESTING DELETE SERVICE",
                processType: "P2"
            };
        
            const url = "/Mobile_ERS/rest/deleteAttachment";
        
            return axios
            .post(url, payloadDeleteAttachment)
            .then(response => {
                notify(response.data.message, SUCCESS);
                console.log(response.data);
            })
            .catch(e => {
                console.log(e);
            });
      }

      function openBase64InNewTab (data, mimeType) {
        var base64String = btoa(String.fromCharCode.apply(null, new Uint8Array(data)));
        console.log("TESTTTT")
        console.log(base64String)

         var byteCharacters = atob(base64String);
        // console.log(byteCharacters)
        // var byteNumbers = new Array(byteCharacters.length);
        // for (var i = 0; i < byteCharacters.length; i++) {
        //     byteNumbers[i] = byteCharacters.charCodeAt(i);
        // }
        // var byteArray = new Uint8Array(byteNumbers);

        const binaryString = Array.from(new Uint8Array(data), byte => String.fromCharCode(byte)).join("");
        var file = new Blob([binaryString], { type: 'image/png' + ';base64' });
        var fileURL = URL.createObjectURL(file);
        window.open(fileURL);
    }

    const getAttachments = () => {
    
        const url = "/Mobile_ERS/rest/getAttachments/TEST2/P2";
    
        return axios
            .get(url)
            .then(response => {
            console.log(response.data);
            console.log(response.data.data[0])
            console.log(response.data.data[0].attachment)
            if(response.data.data[0]){
                setAttachment(response.data.data[0].attachment)
            }

            // const file = new Blob(response.data.data[0].attachment, { type: 'image/png' });
            // const fileURL = URL.createObjectURL(file);
            //window.open(fileURL,'', 'height=650,width=840');

            // var win = window.open();
            //  win.document.write('<iframe src="' + response.data.data[0].attachment  + '" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>');
             
            //  let pdfWindow = window.open("")
            //  pdfWindow.document.write("<iframe width='100%' height='100%' src='data:image/png;base64, " + encodeURI(response.data.data[0].attachment) + "'></iframe>")

            // var image = new Image();
            // image.src = response.data.data[0].attachment;

            // var w = window.open("");
            // w.document.write(image.outerHTML);
            
            // var file = new Blob([response.data.data[0].attachment]);
            // var fileURL = URL.createObjectURL(file);
            // window.open(fileURL);

            //openBase64InNewTab(response.data.data[0].attachment)

            // const binaryString = Array.from(new Uint8Array(response.data.data[0].attachment), byte => String.fromCharCode(byte)).join("");
            // console.log("TESTTTT")
            // console.log(binaryString)

            // var w = window.open('about:blank');
            // w.document.body.appendChild(w.document.createElement('iframe')).src = binaryString;


            })
            .catch(e => {
            console.log(e);
            });
        }

        const testGetAttachmentBlob = () => {
    
            const payloadAttachmentBlobs = {
                xrefId: "TEST2",
                attachmentIds: [1],
            };

            const url = "/Mobile_ERS/rest/getAttachmentBlobs";
        
            return axios
                .post(url, payloadAttachmentBlobs)
                .then(response => {
                console.log(response.data);
                console.log(response.data.data);
                console.log(response.data.data.blobAndInfoList[0].attachment)
                if(response.data.data.blobAndInfoList[0]){
                    setAttachment(response.data.data.blobAndInfoList[0].attachment)
                }
    
                })
                .catch(e => {
                console.log(e);
                });
            }

    const showAttachment = () =>{


        
        const binaryString = Array.from(new Uint8Array(attachment), byte => String.fromCharCode(byte)).join("");
        //console.log(binaryString)

        //const theImage = atob(binaryString);

        return(
            <div>
            <img id="ItemPreview" src={binaryString}/>
            </div>
        );

    }

    return (
        <>
            <CustomButtonDebugLive text="Attachments" onClick={handleClickOpen} />

            <Dialog
                // fullScreen
                maxWidth="xl"
                open={open}
                onClose={handleClose}
                aria-labelledby="form-dialog-title"
            >
                <DialogTitle id="form-dialog-title">
                    Get Attachments Tests
          </DialogTitle>
                <DialogContent>
                    <Container
                        maxWidth="lg"
                        style={{
                            paddingTop: "10px",
                            paddingBottom: "10px",
                            marginTop: "5px",
                            borderStyle: "solid"
                        }}
                    >
                        <Grid container direction="column">


                            
                            <AttachmentReader setAttachmentToInsert={setAttachmentToInsert} setInsertAttachmentDisabled={setInsertAttachmentDisabled} setAttachmentFilename={setAttachmentFilename} setTitleInput={setTitleInput} setAttachmentFileType={setAttachmentFileType}/>
                            <Button
                                disabled={insertAttachmentDisabled}
                                onClick={() => testInsertAttachmentService()}
                                classes={{ root: classes.insertButtonColor }}
                            >
                                Insert Attachment
                            </Button>
                            <CustomButtonDebugLive
                                text="Delete Attachment"
                                onClick={() => testDeleteAttachmentService()}
                            />
                            <CustomButtonDebugLive
                                text="Get Attachment"
                                onClick={() => testGetAttachmentBlob()}
                            />
                            {/* <Grid item>
                                <CustomButtonDebugLive text="SUBMIT" onClick={getPMIViews} />
                            </Grid> */}
                        </Grid>
                        <Grid container direction="column">
                            {attachment ? showAttachment() : null}
                        </Grid>
                    </Container>
                </DialogContent>
                <DialogActions>
                    <Button
                        onClick={handleClose}
                        classes={{ root: classes.buttonColor }}
                    >
                        Cancel
            </Button>
                </DialogActions>


            </Dialog>
        </>
    );
};

export default Attachments_Test;
