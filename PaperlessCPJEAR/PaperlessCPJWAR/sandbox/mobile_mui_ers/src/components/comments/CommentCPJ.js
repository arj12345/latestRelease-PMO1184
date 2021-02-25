import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import scrollToComponent from 'react-scroll-to-component';
import {MOBILE_ERS_BASE } from "../../Constants";

export default class CommentCPJ {
  constructor(
    xrefId,
    xrefSeq,
    badge,
    comments,
    department,
    username,
    cleanup,
    closeLoadingDialog,
  ) {
    this.xrefId = xrefId;
    this.xrefSeq = xrefSeq;
    this.badge = badge;
    this.comments = comments;
    this.department = department;
    this.username = username;
    this.cleanup = cleanup;
    this.closeLoadingDialog = closeLoadingDialog;
  }

  insert() {
    console.log("Send EB CPJ Comment->" + this.xrefId);

    const payload = {
      id: {
        xrefId: this.xrefId,
        xrefSeq: this.xrefSeq,
        createdTime: null //Web Service Side will take care of current timestamp.
      },
      badge: this.badge,
      comments: this.comments,
      department: this.department,
      username: this.username
    };
    // openLoadingDialog(true);

    const url = MOBILE_ERS_BASE + "/addComment/" + this.xrefId;
    const user = "weblogic";
    const pwd = "welcome1";

    axios
      .post(url, JSON.stringify(payload), {
        auth: {
          username: user,
          password: pwd
        }
      })
      .then(
        response => {
          // console.log("DATA:" + response.data.data);
          // console.log(`MESSAGE` + response.data.message);
          // console.log("Success Or Not:" + response.data.success);
          if (response.data.success) {
            notify(response.data.message, SUCCESS);

            //If the submission of the comments was successful then reload dashboard xref value to show updated Comments List
            this.cleanup();
            // scrollToComponent(this.commentsRef, {align: 'top'})

          } else {
            this.closeLoadingDialog();
            notify(response.data.responseMsg, ERROR);
            console.log(error);
          }
        },
        error => {
          this.closeLoadingDialog();
          notify(error.toString(), ERROR);
          console.log(error);
        }
      );
  }
}
