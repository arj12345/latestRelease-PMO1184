import Grid from "@material-ui/core/Grid";
import ImageList from "@material-ui/core/ImageList";
import ImageListItem from "@material-ui/core/ImageListItem";
import React from "react";
import ClickableImage from "./ClickableImage";
import ClickableViewName from "./ClickableViewName";
import { Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { PMI_BASE } from "../../Constants";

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
    height: "750",
  },
  

}));


const PMIListViews = ({ pmis }) => {

  const classes = useStyles();


  const showAllPMIs = () => {

    const viewNames = []

    pmis && pmis.map((pmi, index) => {

      const count = index + 1;

      const viewName = pmi && pmi.modelView.viewName;
      const disclosure = pmi && pmi.owningModel.owningModelId;
      const disclosreRev = pmi && pmi.owningModel.owningModelRev;
      const toolTip = pmi && pmi.modelView.viewName + `Click to open FullScreen.`;

      const headerTitle = `${viewName}  ${disclosure}/${disclosreRev}`

      const newImageURL = `${PMI_BASE}/searchlight/api/v1/view/${viewName}/${disclosure}/${disclosreRev}/image`

      viewNames.push(
        <Grid item>
          <Grid container direction="row">
            <ClickableViewName count={count} viewName={viewName} disclosure={disclosure} disclosreRev={disclosreRev} />
          </Grid>
        </Grid>

      )

    })
    return viewNames;
  }


  return (
    <div className={classes.root}>
      {/* <Grid container direction="column" > */}
      {/* < ImageList className={classes.imageList} cols={1} > */}
        {showAllPMIs()}
        {/* </ImageList> */}

      {/* </Grid> */}

    </div>

  );
};

export default PMIListViews;
