import FormControlLabel from "@material-ui/core/FormControlLabel";
import Grid from "@material-ui/core/Grid";
import Switch from '@material-ui/core/Switch';
import React, { useState } from "react";
import PMIListViews from "../pmi/PMIListViews";
import PMIServices from "../pmi/PMIServices";
import PMIViewsDisplay from "../pmi/PMIViewsDisplay";


const PMITabView = ({ xref, tab }) => {

  const [pmis, setPMIS] = useState([]);
  const [showAllPMIs, setShowAllPMIs] = useState(false);
  const [switchLabel, setSwitchLabel] = useState("Work Order Views");

  const handleSwitchToggle = () => {

    // console.log("Before set: " +showAllPMIs)
    const testToggle = !showAllPMIs ? "9ZU4X" : "9ZU43"  //TODO  Used for testing only.  2 stage xrefs that have 2 different pmi views.  Remove when better test data available.
    !showAllPMIs ? setSwitchLabel("All Related Views") : setSwitchLabel("Work Order Views")

    // const pmiServ = new PMIServices(testToggle);  //TODO Jury rigged since we don't have test data to work with for this scenario. Uncomment this to test different PMI view once toggle is hit.  Forces toggle between 9ZU4X and 9ZU43 
    const pmiServ = new PMIServices(xref);

    pmiServ.getViews(showAllPMIs).then((response) => {

      response && setPMIS(response);
      // console.log(response)
      // notify(`Got ${response.length} PMI Views!!`, SUCCESS);
    }).catch(error => {
      // notify("Failed getting PMI Views " + error.toString(), ERROR); 
      // notify("Failed getting PMI Views " + error.response.data.errors.LOA, ERROR); 
    })

    setShowAllPMIs(!showAllPMIs);
  }

  const displayTabView = () => {


    if (tab === 0)
      return (

        <>
          <Grid container direction="column">
            {pmis.length > 0 && <PMIViewsDisplay pmis={pmis} />}
          </Grid>
        </>
      )
    else if (tab === 1)
      return (

        <>
          <Grid container direction="column">
            {pmis.length > 0 && <PMIListViews pmis={pmis} />}
          </Grid>
        </>
      )
  }

  React.useEffect(() => {

    const pmiServ = new PMIServices(xref);

    pmiServ.getDefaultViews().then((response) => {

      response && setPMIS(response);
      // console.log(response)
      // notify(`Got ${response.length} PMI Views!!`, SUCCESS);
    }).catch(error => {
      // notify("Failed getting PMI Views " + error.toString(), ERROR); 
      // notify("Failed getting PMI Views " + error.response.data.errors.LOA, ERROR); 
    })
  }, []);

  return (
    <div style={{ marginTop: "0px", paddingTop: "0px" }}>
      <FormControlLabel
        control={
          <Switch
            checked={showAllPMIs}
            onChange={handleSwitchToggle}
            color="primary"
            value="showAllPMIs"
          />
        }
        label={switchLabel}
        style={{ paddingBottom: "1%" }}
      />
      {displayTabView()}
    </div>
  );
};

export default PMITabView;
