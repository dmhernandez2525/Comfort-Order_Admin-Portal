import React, { useState } from "react";
import { Mutation } from "react-apollo";
import { withRouter } from "react-router-dom";
import classnames from "classnames";

import Mutations from "../../../graphql/mutations";

import "./CreateSurvey.scss";

const { CREATE_SURVEY } = Mutations;

const CreateSurvey = () => {
  const [url, seturl] = useState("Demo Site url");
  const [userId, setuserId] = useState("5dee13bb4613a10017103002");

  const businessInputTypes = {
    url: seturl,
    userId: setuserId,
  };
  const businessStateTypes = {
    url: url,
    userId: userId,
  };

  const updateCache = (client, { data }) => {
    client.writeData({
      // rfq make it so that on creation of a new site that it automaticaly adds it to the master account
      data: { businesses: data.makeBusiness },
    });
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
      mutation={CREATE_SURVEY}
      update={(cache, data) => updateCache(cache, data)}
      onCompleted={(cache, data) => {
        debugger;
      }}
    >
      {(makeSurvey, { loading, error, data }) => {
        if (error) {
          return <div>{error}</div>;
        }
        if (loading) {
          return <div>...Loading</div>;
        }
        return (
          <div className="format-make-site">
            <div className="create-business-site">{displayBusinessInputs}</div>
            <button
              onClick={() =>
                makeSurvey({
                  variables: {
                    url: url,
                    data: userId,
                  },
                })
              }
            >
              Create Survey
            </button>
          </div>
        );
      }}
    </Mutation>
  );
};

export default withRouter(CreateSurvey);
