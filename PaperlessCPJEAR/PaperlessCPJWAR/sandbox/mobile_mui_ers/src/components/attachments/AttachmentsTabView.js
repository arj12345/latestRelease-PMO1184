import Divider from "@material-ui/core/Divider";
import Grid from "@material-ui/core/Grid";
import Button from "@material-ui/core/Button";
import React, { useState } from "react";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import AttachmentReader from "../attachments/AttachmentReader";
import AttachmentsDisplay from "../attachments/AttachmentsDisplay";
import AddAttachment from "../attachments/AddAttachment";
import AttachmentServices from "../attachments/AttachmentServices";
import CustomButton from "../customShared/CustomButton";

const AttachmentsTabView = ({ xref, sequence, processType, routingType, tab, attachments, userInfo, handleSubmit, isAuthorizedForAttDelete, isAuthorizedForAttAdd }) => {

  // const [attachments, setAttachments] = useState([]);
  // const [attachmentToInsert, setAttachmentToInsert] = useState(null);
  // const [insertAttachmentDisabled, setInsertAttachmentDisabled] = useState(true)
  // const [attachmentTitle, setAttachmentTitle] = useState("");
  const [openAddAttachment, setOpenAddAttachment] = useState(false);

  const handleOpenAddAttachment = () => {
    setOpenAddAttachment(true)
  }

  const displayTabView = () => {

    if (tab === 0)
      return (

        <>
          <Grid container direction="column">
            <AttachmentsDisplay xref={xref} sequence={sequence} processType={processType} routingType={routingType} userInfo={userInfo} handleSubmit={handleSubmit} attachments={attachments} isAuthorizedForAttDelete={isAuthorizedForAttDelete} isAuthorizedForAttAdd={isAuthorizedForAttAdd}/>

            {/* <Divider style={{ background: "black", height: 7, marginTop: "2rem", marginBottom: "2rem" }} /> */}
            {/* <Divider style={{height: 2, marginTop: "1rem", marginBottom: "1rem" }}/> */}

            {isAuthorizedForAttAdd ? 
            <CustomButton 
            noMargin={true}
            text="Add New Attachment"
            onClick={handleOpenAddAttachment}
            />
            : 
            <CustomButton 
            disabled={true}
            noMargin={true}
            text="Add New Attachment"
            onClick={handleOpenAddAttachment}
            />
            }
            

          </Grid>

          {openAddAttachment === true ? (
            <AddAttachment xref={xref} sequence={sequence} processType={processType} routingType={routingType} userInfo={userInfo} handleSubmit={handleSubmit} openAddAttachment={openAddAttachment} setOpenAddAttachment={setOpenAddAttachment}/>
          ) : null}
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
