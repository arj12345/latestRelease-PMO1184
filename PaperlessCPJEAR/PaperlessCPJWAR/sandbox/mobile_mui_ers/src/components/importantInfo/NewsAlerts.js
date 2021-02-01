import { Typography } from "@material-ui/core";
import React from "react";
import {P2_FINAL_NDT} from "../../Constants";

const NewsAlerts = ({ currentRouting, workActivityQuals }) => {
  // workActivityQuals
  //   ? console.log("News Alerts: " + workActivityQuals.isqualifiedoutput)
  //   : null;

  const showWorkActivityValidationMessage = () => {
    //Only show the below alert messages if we are on FINAL NDT routing
    if (currentRouting === P2_FINAL_NDT) {
      if (workActivityQuals) {
        //First check if this user does not exist in the PQS DB.
        const badge = workActivityQuals.isqualifiedoutput
          ? workActivityQuals.isqualifiedoutput.inputbadge
          : null;

        if (badge === null) {
          return (
            <Typography variant="h6" style={{ color: "red" }}>
              {" "}
              You are not work activity authorized. Verify PQS DB account.{" "}
            </Typography>
          );
        } else {
          const waQualID = workActivityQuals.isqualifiedoutput
            .isqualifiedlist[0]
            ? workActivityQuals.isqualifiedoutput.isqualifiedlist[0].qualid
            : null;
          const isQualified = workActivityQuals.isqualifiedoutput
            .isqualifiedlist[0]
            ? workActivityQuals.isqualifiedoutput.isqualifiedlist[0].isqualified
            : null;

          const message = isQualified
            ? `${badge} is work activity authorized for ${waQualID}`
            : `${badge} is not work activity authorized for ${waQualID}`;
          const messageColor = isQualified === true ? "green" : "red";

          return (
            <Typography variant="h6" style={{ color: messageColor }}>
              {" "}
              {message}
            </Typography>
          );
        }
      }
    }
  };

  return <>{showWorkActivityValidationMessage()}</>;
};

export default NewsAlerts;
