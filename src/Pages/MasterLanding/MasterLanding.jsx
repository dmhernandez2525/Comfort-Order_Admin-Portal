import React, { useState } from "react";
import { withRouter } from "react-router-dom";
import classnames from "classnames";

import AllBusiness from "../../components/MasterAccount/AllBusiness/AllBusiness";
import AllBusinessUsers from "../../components/MasterAccount/AllBusinessUsers/AllBusinessUsers";
// import CreateBusiness from "../../components/CreateBusiness";
import CreateSurvey from "../../components/@mockups/CreateSurvey";
import CreateBusiness from "../../components/MasterAccount/CreateBusiness";
import MasterRegister from "../../components/MasterAccount/MasterRegister";

import DomainName from "../../components/DomainName";
import Discovery from "../../components/MasterAccount/Discovery";

import "./MasterLanding.scss";

const MasterLanding = () => {
  const [active, setActive] = useState("CreateBusinessSite");
  const navOptions = [
    "CreateBusinessSite",
    "AllBusinessSites",
    "AllBusinessUsers",
    "MakeUser",
    "DomainName",
    "Discovery",
    "Survey",
    "Test",
  ];
  const displayNavButtons = navOptions.map((navOption) => {
    return <button onClick={() => setActive(navOption)}>{navOption}</button>;
  });

  return (
    <div>
      <div className="master-landing__button-wrapper">{displayNavButtons}</div>

      <div
        className={classnames({
          "master-landing__nav-options": true,
          "master-landing__nav-options-active": active === "AllBusinessSites",
        })}
      >
        <h1 className="main-all-sites">All Business Sites</h1>
        <AllBusiness />
      </div>

      <div
        className={classnames({
          "master-landing__nav-options": true,
          "master-landing__nav-options-active": active === "AllBusinessUsers",
        })}
      >
        <h1 className="main-all-bus-users">All Business Users</h1>
        <AllBusinessUsers />
      </div>

      <div
        className={classnames({
          "master-landing__nav-options": true,
          "master-landing__nav-options-active": active === "CreateBusinessSite",
        })}
      >
        <h1 className="main-make-business">Create Business Site</h1>
        <CreateBusiness />
      </div>

      <div
        className={classnames({
          "master-landing__nav-options": true,
          "master-landing__nav-options-active": active === "MakeUser",
        })}
      >
        <h1 className="main-make-user">Make User</h1>
        <MasterRegister />
      </div>

      <div
        className={classnames({
          "master-landing__nav-options": true,
          "master-landing__nav-options-active": active === "DomainName",
        })}
      >
        <h1 className="main-all-sites">Domain Name</h1>
        <DomainName />
      </div>

      <div
        className={classnames({
          "master-landing__nav-options": true,
          "master-landing__nav-options-active": active === "Test",
        })}
      ></div>

      <div
        className={classnames({
          "master-landing__nav-options": true,
          "master-landing__nav-options-active": active === "Discovery",
        })}
      >
        <h1 className="main-all-sites">Discovery</h1>
        <Discovery />
      </div>
      <div
        className={classnames({
          "master-landing__nav-options": true,
          "master-landing__nav-options-active": active === "Survey",
        })}
      >
        <h1 className="main-all-sites">Survey</h1>
        {/* TODO This is temporary  */}
        <CreateSurvey />
      </div>
    </div>
  );
};

export default withRouter(MasterLanding);
