import React, { useState } from "react";
import { Mutation } from "react-apollo";

import Mutations from "../../graphql/mutations";
import MakeTeam from "../MakeTeam";
import MakeSpotlightGallery from "../MakeSpotlightGallery";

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
        const Components = {
          Team: MakeTeam,
          SpotlightGallery: MakeSpotlightGallery,
          // Pricing
          // About
          // Hours
          // ImageCarousel
          // Menu
        };
        const ComponentType = Components[returnType];
        return (
          <div className="">
            <ComponentType setFeatureData={setFeatureData} />
            <button
              onClick={() =>
                CreateFeature({
                  variables: {
                    cssName: "1",
                    name: returnType,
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
