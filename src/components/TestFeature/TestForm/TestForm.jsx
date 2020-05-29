import React, { useState, useEffect } from "react";

import "./TestForm.scss";

const TestForm = ({ handleFormAddValues, submitMyValues }) => {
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
      <div>FORM</div>
      <div>
        <input
          value={valueX}
          onChange={(e) => setValueX(e.target.value)}
          type="text"
        />
      </div>
      <div>
        <input
          value={valueY}
          onChange={(e) => setValueY(e.target.value)}
          type="text"
        />
      </div>
      <div>
        <input
          value={valueZ}
          onChange={(e) => setValueZ(e.target.value)}
          type="text"
        />
      </div>

      {/* <button onClick={handleSubmit}>Save</button> */}
    </div>
  );
};

export default TestForm;
