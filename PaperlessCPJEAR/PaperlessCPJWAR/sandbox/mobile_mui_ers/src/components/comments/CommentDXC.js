import axios from "axios";
import notify, { ERROR, SUCCESS } from "../alerts/notifier";
import { EBDT_BASE } from "../../Constants";

export default class CommentDXC {
  constructor(xrefId, comments, cleanup, closeLoadingDialog, setOpenSignDrawer) {
    this.xrefId = xrefId;
    this.comments = comments;
    this.cleanup = cleanup;
    this.closeLoadingDialog = closeLoadingDialog;
    this.setOpenSignDrawer = setOpenSignDrawer;
  }

  insert() {
    console.log("Send DXC CPJ Comment->" + this.xrefId);

    const payload = {
      sequence: "",
      comment: this.comments,
      date: "",
      name: "",
      badge: "",
      dept: ""
    };

    const url = EBDT_BASE + "/rest/ersso/comments/add/" + this.xrefId;

    axios
      .post(url, JSON.stringify(payload), {
        headers: {
          "Content-Type": "application/json"
        }
      })
      .then(
        response => {
          // console.log(response);
          if (response.data.status.toUpperCase() == "SUCCESS") {
            notify(response.data.responseMsg, SUCCESS);

            //If the submission of the comments was successful then reload dashboard xref value to show updated Comments List
            // this.handleSubmit();
            // this.closeLoadingDialog();
            this.setOpenSignDrawer(false)
            this.cleanup();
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
