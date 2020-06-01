import React, { useState, useEffect, Component } from "react";
import { FileUpload, Input } from "@comfort-order/dry";

import MakePricingDetails from "./MakePricingDetails";

import "./MakePricingForm.scss";

const MakePricingForm = ({ handleFormAddValues, submitMyValues }) => {
  // peaces of state for this component
  const [price, setPrice] = useState("");
  const [name, setName] = useState("");

  // peaces of state for lower component
  const [forms, setForms] = useState([]);
  const [valuesAllFormValues, setAllFormValues] = useState([]);
  const [shouldSubmit, setShouldSubmit] = useState(false);

  // Start logic for this component
  //
  //
  const handleSubmit = () => {
    if (submitMyValues) {
      const allValues = { price, name, details: valuesAllFormValues };
      debugger;
      const submitValues = async () => {
        await handleFormAddValues(allValues);
      };
      submitValues();
    }
  };

  useEffect(handleSubmit, [submitMyValues]);
  //
  //
  // End logic for this component

  // Start logic for lower component
  //
  //
  const handleLowerFormAddValues = async (values) => {
    await setAllFormValues((prevValue) => prevValue.concat(values));
  };

  const handleFormAdd = async () => {
    await setForms(
      forms.concat(
        <MakePricingDetails
          key={forms.length}
          handleFormAddValues={handleLowerFormAddValues}
          submitMyValues={false}
        />
      )
    );
  };

  const handleSetSubmitValues = async () => {
    debugger;

    let testClone = forms.map((formCom) => {
      let testprops = Object.assign({}, formCom.props);

      testprops.submitMyValues = true;
      return React.cloneElement(formCom, testprops);
    });
    await setForms(testClone);
    await setShouldSubmit(true);
  };

  const handleLowerSubmit = () => {
    if (shouldSubmit) {
      //  you can no return all of the data with from hear using
      //  the valuesAllFormValues peace of state

      // after the first time you should not call agein
      setShouldSubmit(false);
    } else {
      debugger;
      handleSetSubmitValues();
    }
  };

  if (shouldSubmit) handleLowerSubmit();
  //
  //
  // End logic for lower component

  return (
    <div className="team-form">
      {/* Start markdown for this component */}
      <p className="team-form__header">Pricing Form</p>

      <div className="team-form__main-inputs-wrapper">
        <div className="team-form__main-inputs">
          <Input
            label="Name Of Product"
            onChange={(e) => setName(e.target.value)}
            type="text"
          />
          <Input
            label="Price"
            onChange={(e) => setPrice(e.target.value)}
            type="text"
          />
        </div>
      </div>

      {/* End markdown for this component */}
      {/* Start markdown for lower component */}
      <div className="team-form__lower-inputs-wrapper">
        <div className="team-form__lower-inputs">
          <div className="team-form__button-wrapper">
            <button
              className="team-form__add-form-button"
              onClick={handleFormAdd}
            >
              Add Detail
            </button>
            <button onClick={handleLowerSubmit}>Submit</button>
          </div>

          {forms}
        </div>
      </div>

      {/* End markdown for lower component */}
    </div>
  );
};

export default MakePricingForm;
