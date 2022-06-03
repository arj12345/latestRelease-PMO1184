import Grid from "@material-ui/core/Grid";
import ImageList from "@material-ui/core/ImageList";
import ImageListItem from "@material-ui/core/ImageListItem";
import React from "react";
import ClickableImage from "./ClickableImage";
import { Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(theme => ({
  root: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    overflow: 'hidden',
    backgroundColor: theme.palette.background.paper,
  },
  imageList: {
    width: "100%",
    // height: 750,
  },

}));


const PMIViewsDisplay = ({ pmis }) => {

  const classes = useStyles();


  const showAllPMIs = () => {

    const images = []

    //Hardcoded example to show smaller images controlled by Grid
    // images.push(
    //   <Grid item>
    //     <Grid container direction="row">
    //       <ClickableImage url={`http://localhost:8080/searchlight/api/v1/view/012%20-%20A47%20PLAN%20VIEW%20%28013%29/DISCL022999/A/image`} />
    //     </Grid>
    //   </Grid>
    // )


    // images.push(
    //   <ImageListItem cols={4 || 1}>

    //     <Typography variant="h6" style={{ font: "serif", color: "#5F5F5F" }}>
    //       Test ViewName Title
    //     </Typography>

    //     <ClickableImage url={`http://localhost:8080/searchlight/api/v1/view/012%20-%20A47%20PLAN%20VIEW%20%28013%29/DISCL022999/A/image`} />

    //   </ImageListItem>

    // )

    pmis && pmis.map((pmi, index) => {

      const imageCount = index + 1;

      const viewName = pmi && pmi.modelView.viewName;
      const disclosure = pmi && pmi.owningModel.owningModelId;
      const disclosreRev = pmi && pmi.owningModel.owningModelRev;
      // const toolTip = pmi && pmi.modelView.viewName + `Double click for fullscreen view`;

      // const headerTitle = `${viewName}  ${disclosure}/${disclosreRev}`
      const headerTitle = `${imageCount}. ${viewName}`

      const newImageURL = `http://localhost:8080/searchlight/api/v1/view/${viewName}/${disclosure}/${disclosreRev}/image`

      images.push(
        <ImageListItem key={index}>
          <Typography variant="h6" style={{fontStyle: "bold",  font: "serif", color: "#5F5F5F"}}>
            {headerTitle}
          </Typography>
          <ClickableImage url={newImageURL} viewName={viewName} disclosure={disclosure} disclosreRev={disclosreRev} />
        </ImageListItem>
      )

    })
    debugger
    return images;
  }


  return (
    <div className={classes.root}>
      < ImageList rowHeight={300} className={classes.imageList} cols={4} >
        {showAllPMIs()}
      </ImageList>

    </div>

  );
};

export default PMIViewsDisplay;
