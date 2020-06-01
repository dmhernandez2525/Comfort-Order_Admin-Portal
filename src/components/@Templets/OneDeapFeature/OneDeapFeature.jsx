import React, { useState, useEffect } from "react";

import "./OneDeapFeature.scss";

const OneDeapFeature = ({ setFeatureData }) => {
  const [valueX, setValueX] = useState("");
  const [valueY, setValueY] = useState("");
  const [valueZ, setValueZ] = useState("");

  const handleSubmit = () => {
    setFeatureData({ valueX, valueY, valueZ });
  };

  useEffect(handleSubmit, [submitMyValues]);

  return (
    <div>
      <div className="test-feature-form__header">FORM Name</div>
      <div>
        <div className="test-feature-form__main-inputs">
          <input
            value={valueX}
            onChange={(e) => setValueX(e.target.value)}
            type="text"
          />
          <input
            value={valueY}
            onChange={(e) => setValueY(e.target.value)}
            type="text"
          />
          <input
            value={valueZ}
            onChange={(e) => setValueZ(e.target.value)}
            type="text"
          />
        </div>
        <button onClick={handleSubmit}>Submit Values</button>
      </div>
    </div>
  );
};

export default OneDeapFeature;
