import { makeStyles } from '@material-ui/core/styles';
import Typography from "@material-ui/core/Typography";
import React from "react";
import HTMLToolTip from "../customShared/HTMLToolTip";
import PMILargerView from "./PMILargerView";

const useStyles = makeStyles(theme => ({
  imageSizing: {
    flex: 1,
    // height: "20%",
    width: "80%",
    resizeMode: "contain"
  },
}));

const ClickableImage = ({ url, viewName, disclosure, disclosreRev }) => {
  const classes = useStyles();

  const [tabIndex, setTabIndex] = React.useState(0);   //INitial Information default to first tab

  const [openPMILargeView, setOpenPMILargeView] = React.useState(false);

  const handleImageClick = (e) => {

    switch (e.detail) {  //Check for number of mouse clicks
      case 1:
        // var win = window.open(url, "_blank");  //Do not send to new windows browser tab due to some security concerns?
        // var win = window.open("https://homeport.ecms.gdeb.com/Pages/default.aspx", "_blank");  //Do not send to new windows browser tab due to some security concerns?

        setOpenPMILargeView(!openPMILargeView);
        break;
      // case 2:
      //   // console.log("Double Click!!");
      //   var win = window.open(url, "_blank");

      //   if (win) {
      //     win.focus();
      //   } else {
      //     notify(`Unable to open up image. Try again later.`, ERROR)
      //   }
      //   break;
      // case 3:
      // console.log("Triple Clicked!!!");
      // break;
    }

  }

  // const imageMouseOver = () => {
  //   // alert("image mouseOver");
  // }

  return (
    <>
      <HTMLToolTip
        title={
          <React.Fragment>
            <Typography color="inherit">{viewName}</Typography>
            <Typography color="inherit">{disclosure}/{disclosreRev}</Typography>
            <b><em>{"Click for fullscreen view"}</em></b>
          </React.Fragment>
        }>
        <img src={url} onClick={handleImageClick} className={classes.imageSizing} />
      </HTMLToolTip>

      {openPMILargeView && (<PMILargerView
        url={url}
        viewName={viewName}
        disclosure={disclosure}
        disclosureRev={disclosreRev}
        openPMILargeView={openPMILargeView}
        handleImageClick={handleImageClick} />)}
    </>
  );
};

export default ClickableImage;
