import React, { useState } from "react";
import { Mutation } from "react-apollo";
import { withRouter } from "react-router-dom";
import { Templates, Select, Input } from "@comfort-order/dry";
import classnames from "classnames";

import Mutations from "../../../graphql/mutations";

import MakeFeature from "../../MakeFeatureHoc";
// import Pricing from "../../Features/CreateFeatures/MakePriceing";
// import About from "../../Features/CreateFeatures/MakeAbout";
// import Hours from "../../Features/CreateFeatures/MakeHours";
// import ImageCarousel from "../../Features/CreateFeatures/MakeImageCarousel";
// import SpotlightGallery from "../../Features/CreateFeatures/MakeSpotlightGallery";
// import Team from "../../Features/CreateFeatures/MakeTeam";
// import Menu from "../../Features/CreateFeatures/MakeMenu";

import "./CreateBusiness.scss";

const { CREATE_BUSINESS } = Mutations;

const CreateBusiness = () => {
  const [name, setname] = useState("Demo Site name");
  const [url, seturl] = useState("Demo Site url");
  const [phoneNumber, setphoneNumber] = useState("Demo Site phoneNumber");
  const [address, setaddress] = useState("Demo Site address");
  const [slogan, setslogan] = useState("Demo Site slogan");
  const [template, settemplate] = useState("");
  const [userId, setuserId] = useState("5dee13bb4613a10017103002");
  const [message, setmessage] = useState("");
  const [allFeaturesId, setallFeaturesId] = useState([]);
  const [allFeatures, setallFeatures] = useState([]);
  const [shouldDisplaySelect, setShouldDisplaySelect] = useState(false);
  const [currentSelect, setCurrentSelect] = useState(false);

  const businessInputTypes = {
    name: setname,
    url: seturl,
    phoneNumber: setphoneNumber,
    address: setaddress,
    slogan: setslogan,
    userId: setuserId,
  };
  const businessStateTypes = {
    name: name,
    url: url,
    phoneNumber: phoneNumber,
    address: address,
    slogan: slogan,
    userId: userId,
  };

  let messageSite;
  if (message !== "") {
    messageSite = (
      <div className="siteLink">
        <a href={`http://localhost:3001/#/site/${message}`} target="_blank">
          Visit Your new Site
        </a>
      </div>
    );
  }

  const updateCache = (client, { data }) => {
    displayMessage(data);
    client.writeData({
      // rfq make it so that on creation of a new site that it automaticaly adds it to the master account
      data: { businesses: data.makeBusiness },
    });
  };

  const displayMessage = (data) => {
    alert(`Your New Site Is UP!!`);
    setmessage({ message: data.makeBusiness._id });
  };

  const handleFeatureSubmit = (feature, data) => {
    debugger;
  };

  const CreateFeature = async (type) => {
    await setallFeatures(
      allFeatures.concat(
        <MakeFeature handleFeatureSubmit={handleFeatureSubmit} />
      )
    );
  };

  const displayTemplateDropDown = () => {
    const allTemplateOptions = Object.keys(Templates).map((templateName) => {
      return <option value={templateName}>{templateName}</option>;
    });
    return (
      <div className="new-site-data-div">
        <select
          className="new-site-data"
          value={template}
          onChange={(e) => settemplate(e.target.value)}
        >
          <option defaultValue>template</option>
          {allTemplateOptions}
        </select>
      </div>
    );
  };

  const displayBusinessInputs = Object.keys(businessInputTypes).map(
    (inputTypeName) => {
      return (
        <input
          className="new-site-data"
          onChange={(e) => businessInputTypes[inputTypeName](e.target.value)}
          value={businessStateTypes[inputTypeName]}
          placeholder={inputTypeName}
        />
      );
    }
  );

  return (
    <Mutation
      mutation={CREATE_BUSINESS}
      update={(cache, data) => updateCache(cache, data)}
      onCompleted={(cache, data) => {}}
    >
      {(makeBusiness, { loading, error, data }) => {
        if (error) {
          return <div>{error}</div>;
        }
        return (
          <div className="format-make-site">
            <div className="create-business-site">
              {displayBusinessInputs}
              {displayTemplateDropDown()}
            </div>

            <div className="create-business__feature-wrapper">
              <div className="create-business__feature-input-wrapper">
                <div>
                  {messageSite}
                  <div className="create-business__button-wrapper">
                    <button onClick={() => CreateFeature(currentSelect)}>
                      Add Feature
                    </button>

                    <button
                      onClick={() =>
                        makeBusiness({
                          variables: {
                            name: name,
                            url: url,
                            phoneNumber: phoneNumber,
                            address: address,
                            slogan: slogan,
                            template: template,
                            userId: userId,
                            features: allFeaturesId,
                          },
                        })
                      }
                    >
                      Create Site
                    </button>
                  </div>

                  <div className="create-business__select-wrapper">
                    <p>Select Type</p>
                    <Select
                      onClick={(value) => console.log(value)}
                      onChange={(value) => {
                        setCurrentSelect(value);
                      }}
                      children={{
                        Pricing: "Pricing",
                        About: "About",
                        Hours: "Hours",
                        Image: "Image",
                        Spotlight: "Spotlight",
                        Team: "Team",
                        Menu: "Menu",
                      }}
                    />
                  </div>

                  {allFeatures}
                </div>
              </div>
            </div>
          </div>
        );
      }}
    </Mutation>
  );
};

export default withRouter(CreateBusiness);
