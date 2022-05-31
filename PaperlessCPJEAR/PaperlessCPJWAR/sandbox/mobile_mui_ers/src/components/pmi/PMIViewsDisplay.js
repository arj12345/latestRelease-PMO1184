import Grid from "@material-ui/core/Grid";
import React from "react";
import ClickableImage from "./ClickableImage";
import { Typography } from "@material-ui/core";


const PMIViewsDisplay = ({ pmis }) => {

  const showAllPMIs = () => {

    const images = []

    images.push(
      <Grid item>
        <Grid container direction="row">
          <ClickableImage url={`http://localhost:8080/searchlight/api/v1/view/012%20-%20A47%20PLAN%20VIEW%20%28013%29/DISCL022999/A/image`} />
        </Grid>
      </Grid>
    )

    pmis && pmis.map((pmi) => {

      const viewName = pmi && pmi.modelView.viewName;
      const disclosure = pmi && pmi.owningModel.owningModelId;
      const disclosreRev = pmi && pmi.owningModel.owningModelRev;
      const toolTip = pmi && pmi.modelView.viewName;

      const headerTitle = `${viewName}  ${disclosure}/${disclosreRev}`

      const newImageURL = `http://localhost:8080/searchlight/api/v1/view/${viewName}/${disclosure}/${disclosreRev}/image`

      images.push(
        <Grid item>
          <Grid container direction="column">
            <Typography variant="h6" style={{ font: "serif", color: "#5F5F5F" }}>
              {headerTitle}
            </Typography>

            <ClickableImage url={newImageURL} toolTip={toolTip} />
          </Grid>
        </Grid>
      )

    })

    return images;
  }


  return (
    <>
      {showAllPMIs()}
    </>

  );
};

export default PMIViewsDisplay;
