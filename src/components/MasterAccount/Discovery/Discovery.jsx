import React, { useState } from "react";
import { Select } from "@comfort-order/dry";

import TakeSurvey from "./TakeSurvey";

import { industries } from "./industries";
import {
  generateQuestionPath,
  generateSurvey,
  generatePreDiscoveryResources,
} from "./utils";

const Discovery = () => {
  const [primeIndustry, setPrimeIndustry] = useState(false);
  const [subIndustry, setSubIndustry] = useState(false);
  const [displaySurvey, setDisplaySurvey] = useState(false);
  const [finishSurvey, setFinishSurvey] = useState(false);
  const [finishedSurveyValues, setFinishedSurveyValues] = useState("");

  let test = industries;
  let test2 = test.industries.map((obj) => {
    return obj.industry.industryName;
  });

  let children = {};
  let subChildren = {};

  test2.forEach((industry) => (children[industry] = industry));
  let displaySubIndustry = () => {
    let test3 = test.industries.filter((obj) => {
      return obj.industry.industryName === primeIndustry;
    });
    return test3;
  };

  let subIndustrySelect;
  let survey;

  if (primeIndustry) {
    let te = displaySubIndustry();
    te[0].subIndustries.forEach((obj) => {
      subChildren[obj.industryName] = obj.industryName;
    });
    subIndustrySelect = (
      <div>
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

  if (primeIndustry && subIndustry) {
    let questions = generateQuestionPath(
      "Natural Resources and Mining",
      subIndustry
    );

    survey = generateSurvey(questions);
  }

  if (finishSurvey) {
    let finishedSurvey = generatePreDiscoveryResources(finishedSurveyValues);
    const miroOutput = finishedSurvey.miro;
    const devOutput = finishedSurvey.dev;
    debugger;
  }
  return (
    <div>
      {!displaySurvey && (
        <>
          <span>Enter Primary Industry</span>
          <Select
            onChange={setPrimeIndustry}
            handleBlur={() => console.log("fixed")}
            onClick={() => console.log("fixed")}
            children={children}
          />
        </>
      )}

      {subIndustrySelect && !displaySurvey && subIndustrySelect}
      {primeIndustry && subIndustry && !displaySurvey && (
        <div>
          <button onClick={() => setDisplaySurvey(true)}>Take Survey </button>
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
