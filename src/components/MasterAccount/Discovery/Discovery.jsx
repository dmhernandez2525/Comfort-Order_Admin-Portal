// External Packages
import React, { useState } from "react";
import { Select } from "@comfort-order/dry";

// Local Components
import TakeSurvey from "./TakeSurvey";

// Local Mock Data
import { mockApiCallForIndustries } from "./industries";

// Local Utils
import {
  generateQuestionPath,
  generateSurvey,
  generatePreDiscoveryResources,
} from "./utils";

import "./Discovery.scss";

const Discovery = () => {
  const [primaryIndustry, setPrimaryIndustry] = useState(false);
  const [subIndustry, setSubIndustry] = useState(false);
  const [displaySurvey, setDisplaySurvey] = useState(false);
  const [finishSurvey, setFinishSurvey] = useState(false);
  const [finishedSurveyValues, setFinishedSurveyValues] = useState("");

  // TODO This needs to be updated to make a api call to get this data
  let allIndustries = mockApiCallForIndustries;

  let allIndustryPrimaryNames = allIndustries.industries.map((obj) => {
    return obj.industry.industryName;
  });

  // Make a list of all the Primary industry names
  let children = {};
  allIndustryPrimaryNames.forEach(
    (industry) => (children[industry] = industry)
  );

  let subChildren = {};
  let subIndustrySelect;
  let survey;

  // Make a list of all the sub industry names
  let parseSubIndustry = () => {
    // go through the mock api data and grab the
    // sub industry names for the user input primary industry name

    // TODO The api data needs to be refactored so that to
    // can just index ito by user input primary industry name
    // EX. allIndustries.industries[primaryIndustry]

    return allIndustries.industries.filter((obj) => {
      return obj.industry.industryName === primaryIndustry;
    });
  };

  if (primaryIndustry) {
    let subIndustries = parseSubIndustry();

    // TODO This needs to be cleaned up
    // get the sub industries for the by user input primary industry name
    subIndustries[0].subIndustries.forEach((obj) => {
      subChildren[obj.industryName] = obj.industryName;
    });

    // TODO refactor this to be a handle callback function
    subIndustrySelect = (
      <div className="discovery__primary-wrapper">
        <span>Enter Sub Industry</span>
        <Select
          onChange={setSubIndustry}
          handleBlur={() => console.log("fixed")}
          onClick={() => console.log("fixed")}
          children={subChildren}
        />
      </div>
    );
  }

  // TODO refactor this to be a handle callback function
  if (primaryIndustry && subIndustry) {
    // TODO update this to use the actual user inputs
    let questions = generateQuestionPath(
      "Natural Resources and Mining",
      subIndustry
    );

    survey = generateSurvey(questions);
  }

  if (finishSurvey) {
    //  TODO this is as far as i got... Kep going

    let finishedSurvey = generatePreDiscoveryResources(finishedSurveyValues);
    const miroOutput = finishedSurvey.miro;
    const devOutput = finishedSurvey.dev;
    debugger;
  }

  // TODO Refactor this... Way to cluttered and over complicated
  return (
    <div className="discovery">
      {!displaySurvey && (
        <div className="discovery__primary-wrapper">
          <span>Enter Primary Industry</span>
          <Select
            onChange={setPrimaryIndustry}
            handleBlur={() => console.log("fixed")}
            onClick={() => console.log("fixed")}
            children={children}
          />
        </div>
      )}

      {subIndustrySelect && !displaySurvey && subIndustrySelect}
      {primaryIndustry && subIndustry && !displaySurvey && (
        <div className=" discovery__button-wrapper">
          <button
            className="discovery__button"
            onClick={() => setDisplaySurvey(true)}
          >
            Take Survey{" "}
          </button>
        </div>
      )}

      {displaySurvey && (
        <TakeSurvey
          survey={survey}
          setFinishSurvey={setFinishSurvey}
          setFinishedSurveyValues={setFinishedSurveyValues}
        />
      )}
    </div>
  );
};

export default Discovery;
