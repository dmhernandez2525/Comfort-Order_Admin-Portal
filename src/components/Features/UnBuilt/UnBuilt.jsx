import React, { useState, useEffect } from "react";
import {
  allFeatures,
  Select,
  FileUpload,
  AccordionSingle,
} from "@comfort-order/dry";
import * as DRY from "@comfort-order/dry";

import "./UnBuilt.scss";

const UnBuilt = ({ setFeatureData, setFeatureName }) => {
  const [componentName, setComponentName] = useState("");
  const [allFeatureNames, setAllFeatureNames] = useState("");
  const [componentJsonData, setComponentJsonData] = useState("");
  const [images, setImages] = useState([]);

  const handleImageAdd = (imageUrl) => {
    setImages((prevValue) =>
      prevValue.concat(
        <div
          key={`ImageUrlKey${images.length}`}
          className="unbuilt__image-url-input-wrapper"
        >
          <input
            className="unbuilt__image-url-input"
            readOnly={true}
            value={imageUrl}
            type="text"
          />
        </div>
      )
    );
  };

  const handleDone = () => {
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

  let DryComponent = "";
  if (componentName !== "") {
    const DryCom = DRY[componentName];
    let data;
    try {
      JSON.parse(componentJsonData);
      data = JSON.parse(componentJsonData);
    } catch (error) {
      data = "";
    }
    try {
      DryComponent = <DryCom data={data} />;
    } catch (error) {
      DryComponent = <DryCom />;
    }
  }

  useEffect(allFeatureNamesObject, []);
  return (
    <div className="unbuilt">
      <AccordionSingle text="Demo Feature">{DryComponent}</AccordionSingle>
      <FileUpload
        className=""
        label="Images:"
        setImageUrl={handleImageAdd}
        hasSubmitInput={false}
      />

      <div>{images}</div>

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
          <div>{`${componentName} Demo Data`}</div>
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
