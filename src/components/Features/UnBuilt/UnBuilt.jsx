import React, { useState, useEffect } from "react";
import { allFeatures, Select } from "@comfort-order/dry";

import "./UnBuilt.scss";

const UnBuilt = ({ setFeatureData, setFeatureName }) => {
  const [componentName, setComponentName] = useState("");
  const [allFeatureNames, setAllFeatureNames] = useState("");
  const [componentJsonData, setComponentJsonData] = useState("");

  const handleDone = () => {
    let asdf = allFeatures[componentName];
    debugger;

    try {
      JSON.parse(componentJsonData);
      setFeatureData(JSON.parse(componentJsonData));
      setFeatureName(componentName);
    } catch (error) {
      alert("Please Fix json string and try agen");
    }
  };

  const allFeatureNamesObject = () => {
    const returnObject = {};
    Object.keys(allFeatures).forEach((name) => (returnObject[name] = name));
    setAllFeatureNames(returnObject);
  };

  useEffect(allFeatureNamesObject, []);
  return (
    <div className="unbuilt">
      <Select
        onClick={(value) => console.log(value)}
        onChange={(value) => setComponentName(value)}
        children={allFeatureNames}
      />

      <div className="unbuilt__data-input-wrapper">
        <div className="unbuilt__input-wrapper">
          <div>Componet Json Data</div>
          <textarea
            value={componentJsonData}
            onChange={(e) => setComponentJsonData(e.target.value)}
            name=""
            id="json-text-area"
            cols="75"
            rows="50"
          />
        </div>
        <div className="unbuilt__input-wrapper">
          <div>Demo Data</div>
          <textarea
            value={allFeatures[componentName]}
            // value={JSON.stringify(allFeatures[componentName], "  ", 4)}
            name=""
            id=""
            cols="75"
            rows="50"
          />
        </div>
      </div>

      <button onClick={handleDone}>Done</button>
    </div>
  );
};

export default UnBuilt;
