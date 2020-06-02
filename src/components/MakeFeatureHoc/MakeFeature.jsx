import React, { useState } from "react";
import { Mutation } from "react-apollo";

import Mutations from "../../graphql/mutations";
import MakeTeam from "../Features/MakeTeam";
import MakePricing from "../Features/MakePricing";
import MakeSpotlightGallery from "../Features/MakeSpotlightGallery";
import MakeImageCarousel from "../Features/MakeImageCarousel";
import MakeAbout from "../Features/MakeAbout";
import MakeHours from "../Features/MakeHours";

const { CREATE_FEATURE } = Mutations;

const MakeFeature = ({ handleFeatureSubmit, feature, returnType }) => {
  const [featureData, setFeatureData] = useState("");
  return (
    <Mutation
      mutation={CREATE_FEATURE}
      update={(cache, data) => {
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
          Pricing: MakePricing,
          About: MakeAbout,
          Hours: MakeHours,
          ImageCarousel: MakeImageCarousel,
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
