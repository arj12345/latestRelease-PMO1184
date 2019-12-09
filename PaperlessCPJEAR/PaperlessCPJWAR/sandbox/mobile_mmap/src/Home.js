import React from "react";
import { makeStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import BottomNavigation from '@material-ui/core/BottomNavigation';
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';
import AcUnit from '@material-ui/icons/AcUnit';
import DirectionsBike from '@material-ui/icons/DirectionsBike';
import InsertEmoticon from '@material-ui/icons/InsertEmoticon';
import Android from '@material-ui/icons/Android';
import Apple from '@material-ui/icons/Apple';
import JointHulls from './components/JointHulls';
import XREF from './components/XREF';
import CPJHome from './pages/CPJHome';
import MaterialUIExamples from './pages/MaterialUIExamples';

import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  useRouteMatch,
  useParams
} from "react-router-dom";

const useStyles = makeStyles({
  root: {
    width: 777,
  },
});

export default function Home() {
  const classes = useStyles();
  const [value, setValue] = React.useState('recents');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (

    <Router>

      <BottomNavigation value={value} onChange={handleChange} className={classes.root}>
        <BottomNavigationAction component={Link} to="/mobileERS" label="Mobile ERS" value="mobileERS" icon={<Android />} showLabel='true' />
        <BottomNavigationAction component={Link} to="/mobileMMAP" label="Mobile MMAP" value="mobileMMAP" icon={<Apple />} showLabel='true' />
        <BottomNavigationAction component={Link} to="/mobileCPJ" label="Mobile CPJ" value="mobileCPJ" icon={<InsertEmoticon />} showLabel='true' />
        <BottomNavigationAction component={Link} to="/subRoutes" label="SubRoutes" value="subRoutes" icon={<AcUnit />} showLabel='true' />
        <BottomNavigationAction component={Link} to="/muiExamples" label="Material UI" value="muiExamples" icon={<DirectionsBike />} showLabel='true' />
      </BottomNavigation>

      <div>
        {/* <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/topics">Topics</Link>
          </li>
        </ul> */}

        <Switch>
          <Route path="/mobileERS">
            <XREF />
          </Route>
          <Route path="/mobileMMAP">
            <JointHulls />
          </Route>
          <Route path="/mobileCPJ">
            <CPJHome />
          </Route>
          <Route path="/subRoutes">
            <Topics />
          </Route>
          <Route path="/muiExamples">
            <MaterialUIExamples />
          </Route>
        </Switch>
      </div>
    </Router>
  );
}

function Topics() {
  let match = useRouteMatch();

  return (
    <div>
      <h2>Sub Routing Test Cases</h2>

      <ul>
        <li>
          <Link to={`${match.url}/components`}>Components</Link>
        </li>
        <li>
          <Link to={`${match.url}/props-v-state`}>
            Props v. State
          </Link>
        </li>
      </ul>

      {/* The Topics page has its own <Switch> with more routes
          that build on the /topics URL path. You can think of the
          2nd <Route> here as an "index" page for all topics, or
          the page that is shown when no topic is selected */}
      <Switch>
        <Route path={`${match.path}/:topicId`}>
          <Topic />
        </Route>
        <Route path={match.path}>
          <h3>Please select a topic.</h3>
        </Route>
      </Switch>
    </div>
  );
}

function Topic() {
  let { topicId } = useParams();
  return <h3>Requested topic ID: {topicId}</h3>;
}