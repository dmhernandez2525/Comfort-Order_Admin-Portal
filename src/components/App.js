import React from "react";
import { HashRouter, Switch, Route } from "react-router-dom";
import Login from "./Login";

import MasterLanding from "../Pages/MasterLanding";
import AuthRoute from "../util/route_util";
import Nav from "./Nav";

import "@comfort-order/dry/dist/index.css";

require("dotenv").config();

const App = () => {
  return (
    <HashRouter>
      <div>
        <AuthRoute exact path="/" component={Nav} routeType="Home" />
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
