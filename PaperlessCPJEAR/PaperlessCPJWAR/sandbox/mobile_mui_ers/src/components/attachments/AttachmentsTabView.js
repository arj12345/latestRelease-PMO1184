import Divider from "@material-ui/core/Divider";
import Grid from "@material-ui/core/Grid";
import Button from "@material-ui/core/Button";
import React, { useState } from "react";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import AttachmentReader from "../attachments/AttachmentReader";
import AttachmentsDisplay from "../attachments/AttachmentsDisplay";
import AttachmentServices from "../attachments/AttachmentServices";
import CustomButton from "../customShared/CustomButton";

const AttachmentsTabView = ({ xref, sequence, processType, routingType, tab, attachments, userInfo, handleSubmit }) => {

  // const [attachments, setAttachments] = useState([]);
  const [attachmentToInsert, setAttachmentToInsert] = useState(null);
  const [insertAttachmentDisabled, setInsertAttachmentDisabled] = useState(true)
  const [attachmentTitle, setAttachmentTitle] = useState("");

  const handleAddAttachment = () => {
    const attachmentsServices = new AttachmentServices(xref, sequence, processType, routingType, userInfo);

    attachmentsServices.insertAttachment(attachmentToInsert,attachmentTitle).then((response) => {

      notify(response.data.message, SUCCESS);
      handleSubmit(xref)

    }).catch(error => {
      notify("Failed attempting to add an attachment" + error.toString(), ERROR);
    })
  }

  const displayTabView = () => {

    if (tab === 0)
      return (

        <>
          <Grid container direction="column">
            {attachments&&attachments.length > 0 && <AttachmentsDisplay xref={xref} sequence={sequence} processType={processType} routingType={routingType} userInfo={userInfo} handleSubmit={handleSubmit} attachments={attachments} />}

            {/* <Divider style={{ background: "black", height: 7, marginTop: "2rem", marginBottom: "2rem" }} /> */}
            <Divider style={{height: 2, marginTop: "1rem", marginBottom: "1rem" }}/>

            <AttachmentReader setAttachmentTitle={setAttachmentTitle} setAttachmentToInsert={setAttachmentToInsert} setInsertAttachmentDisabled={setInsertAttachmentDisabled}/>
            <CustomButton 
              noMargin={true}
              text="Add New Attachment"
              onClick={handleAddAttachment}
              disabled={insertAttachmentDisabled}
            />

          </Grid>
        </>
      )
  }

  // React.useEffect(() => {

  //   const attachments = new AttachmentServices(xref);

  //   attachments.getAttachments().then((response) => {

  //     response && setAttachments(response);

  //   }).catch(error => {
  //     notify("Failed getting Attachments " + error.toString(), ERROR);
  //   })
  // }, []);

  return (
    <>
      {displayTabView()}
    </>
  );
};

export default AttachmentsTabView;
