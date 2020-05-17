import React from "react";
import { HashRouter, Switch, Route } from "react-router-dom";
import Login from "./Login";

import MasterLanding from "./MasterAccount/MasterLanding";
import AuthRoute from "../util/route_util";
import Nav from "./Nav";

require("dotenv").config();

const App = () => {
  return (
    <HashRouter>
      <div>
        <Route exact path="/" component={Nav} />
        <AuthRoute exact path="/login" component={Nav} routeType="auth" />
        <Switch>
          <AuthRoute exact path="/login" component={Login} routeType="auth" />
          <AuthRoute
            exact
            path="/Master"
            component={MasterLanding}
            routeType="Master"
          />
        </Switch>
      </div>
    </HashRouter>
  );
};

export default App;
