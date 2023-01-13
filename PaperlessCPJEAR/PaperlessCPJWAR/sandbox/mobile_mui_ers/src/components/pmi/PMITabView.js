import FormControlLabel from "@material-ui/core/FormControlLabel";
import Grid from "@material-ui/core/Grid";
import Switch from '@material-ui/core/Switch';
import Alert from '@material-ui/lab/Alert';
import React, { useState } from "react";
import PMIListViews from "../pmi/PMIListViews";
import PMIServices from "../pmi/PMIServices";
import PMIViewsDisplay from "../pmi/PMIViewsDisplay";

const PMITabView = ({ xref, tab, setPMIViewsLabel, setPMIViewsListLabel }) => {

  const [pmis, setPMIS] = useState([]);
  const [showAllPMIs, setShowAllPMIs] = useState(false);
  const [switchLabel, setSwitchLabel] = useState("Work Order Views");
  const [toggleWarningAlert, setToggleWarningAlert] = useState(true);

  const handleWarningAlertOnOff = () => {
    setToggleWarningAlert(!toggleWarningAlert)
  }

  const handleSwitchToggle = () => {

    // const testToggle = !showAllPMIs ? "9ZU4X" : "9ZU43"  //TODO  Used for testing only.  2 stage xrefs that have 2 different pmi views.  Remove when better test data available.

    !showAllPMIs ? setSwitchLabel("All Related Views") : setSwitchLabel("Work Order Views")

    // const pmiServ = new PMIServices(testToggle);  //TODO Jury rigged since we don't have test data to work with for this scenario. Uncomment this to test different PMI view once toggle is hit.  Forces toggle between 9ZU4X and 9ZU43 
    const pmiServ = new PMIServices(xref);

    pmiServ.getViews(showAllPMIs).then((response) => {
      response && setPMIS(response)

      const pmiCount = response ? response.length : 0;

      setPMIViewsLabel(`PMI Views (${pmiCount})`);
      setPMIViewsListLabel(`PMI Views List (${pmiCount})`);
    }).catch(error => {
      //400 Error response possible so toggle back to no PMI views if error condition hits
      setPMIViewsLabel([]);
      setPMIViewsLabel(`PMI Views (0)`);
      setPMIViewsListLabel(`PMI Views List (0)`);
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

      const pmiCount = response ? response.length : 0;

      setPMIViewsLabel(`PMI Views (${pmiCount})`);
      setPMIViewsListLabel(`PMI Views List (${pmiCount})`);

    }).catch(error => {

      setPMIViewsLabel(`PMI Views (0)`);
      setPMIViewsListLabel(`PMI Views List (0)`);

    })
  }, []);

  return (
    <div style={{ marginTop: "0px", paddingTop: "0px" }}>
      {toggleWarningAlert && <Alert severity="warning" onClose={() => { handleWarningAlertOnOff() }}>Only data that was successfully captured is displayed. Additional views may exist.</Alert>}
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
