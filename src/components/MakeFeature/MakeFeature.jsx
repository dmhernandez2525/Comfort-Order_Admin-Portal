import React, { useState } from "react";
import { Mutation } from "react-apollo";

import Mutations from "../../graphql/mutations";
import MakeTeam from "../MakeTeam";

const { CREATE_FEATURE } = Mutations;

const MakeFeature = ({ handleFeatureSubmit, feature, returnType }) => {
  debugger;
  const [featureData, setFeatureData] = useState("");
  return (
    <Mutation
      mutation={CREATE_FEATURE}
      update={(cache, data) => {
        debugger;
        handleFeatureSubmit(feature, data.data.makeFeature._id);
      }}
      onCompleted={(cache, data) => {}}
    >
      {(CreateFeature, { loading, error, data }) => {
        if (error) {
          return <div>{error.networkError.message}</div>;
        }
        return (
          <div className="">
            <MakeTeam setFeatureData={setFeatureData} />
            <button
              onClick={() =>
                CreateFeature({
                  variables: {
                    cssName: "1",
                    name: "Team",
                    data: JSON.stringify(featureData),
                    order: "1",
                  },
                })
              }
            >
              Make
            </button>
          </div>
        );
      }}
    </Mutation>
  );
};

export default MakeFeature;
