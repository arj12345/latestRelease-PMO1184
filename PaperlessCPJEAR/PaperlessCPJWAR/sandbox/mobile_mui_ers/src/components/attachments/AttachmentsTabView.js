import Divider from "@material-ui/core/Divider";
import Grid from "@material-ui/core/Grid";
import React, { useState } from "react";
import notify, { ERROR } from "../alerts/notifier";
import AttachmentReader from "../attachments/AttachmentReader";
import AttachmentsDisplay from "../attachments/AttachmentsDisplay";
import AttachmentServices from "../attachments/AttachmentServices";
import CustomButton from "../customShared/CustomButton";

const AttachmentsTabView = ({ xref, tab, attachments }) => {

  // const [attachments, setAttachments] = useState([]);

  const handleAddAttachment = () => {
    notify("Chosen File has been uploaded")
  }

  const displayTabView = () => {

    if (tab === 0)
      return (

        <>
          <Grid container direction="column">
            {attachments&&attachments.length > 0 && <AttachmentsDisplay attachments={attachments} />}

            <Divider style={{ background: "black", height: 7, marginTop: "2rem", marginBottom: "2rem" }} />

            <AttachmentReader />
            <CustomButton
              text="Add New Attachment"
              onClick={handleAddAttachment}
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
