import React, { useState, useEffect } from "react";

import "./TwoDeapFeatureForm.scss";

const TwoDeapFeatureForm = ({ handleFormAddValues, submitMyValues }) => {
  const [valueX, setValueX] = useState("");
  const [valueY, setValueY] = useState("");
  const [valueZ, setValueZ] = useState("");

  const handleSubmit = () => {
    if (submitMyValues) {
      const allValues = { valueX, valueY, valueZ };
      const submitValues = async () => {
        await handleFormAddValues(allValues);
      };
      submitValues();
    }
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
      </div>
    </div>
  );
};

export default TwoDeapFeatureForm;
