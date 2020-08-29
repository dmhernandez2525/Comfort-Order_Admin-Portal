import React, { useState } from "react";

import { Select } from "@comfort-order/dry";

import { industries } from "./industries";
import { generateQuestionPath } from "./utils";

const Discovery = () => {
  const [primeIndustry, setPrimeIndustry] = useState(false);
  const [subIndustry, setSubIndustry] = useState(false);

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
    generateQuestionPath("Natural Resources and Mining", subIndustry);
    debugger;
  }
  return (
    <div>
      <span>Enter Primary Industry</span>
      <Select
        onChange={setPrimeIndustry}
        handleBlur={() => console.log("fixed")}
        onClick={() => console.log("fixed")}
        children={children}
      />
      {subIndustrySelect && subIndustrySelect}
    </div>
  );
};

export default Discovery;
