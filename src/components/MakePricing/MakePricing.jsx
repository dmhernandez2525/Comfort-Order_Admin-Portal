import React, { useState } from "react";

import MakePricingForm from "./MakePricingForm";

import "./MakePricing.scss";

const MakePricing = ({ setFeatureData }) => {
  const [forms, setForms] = useState([]);
  const [valuesAllFormValues, setAllFormValues] = useState([]);
  const [shouldSubmit, setShouldSubmit] = useState(false);

  const handleFormAddValues = async (values) => {
    await setAllFormValues((prevValue) => prevValue.concat(values));
  };

  const handleFormAdd = async () => {
    await setForms(
      forms.concat(
        <MakePricingForm
          key={forms.length}
          handleFormAddValues={handleFormAddValues}
          submitMyValues={false}
        />
      )
    );
  };

  const handleSetSubmitValues = async () => {
    let testClone = forms.map((formCom) => {
      let testprops = Object.assign({}, formCom.props);

      testprops.submitMyValues = true;
      return React.cloneElement(formCom, testprops);
    });
    await setForms(testClone);
    await setShouldSubmit(true);
  };

  const handleSubmit = () => {
    if (shouldSubmit) {
      //  you can no return all of the data with from hear using
      //  the valuesAllFormValues peace of state
      // example
      // const returnImageObject = {};
      // valuesAllFormValues.forEach((imgObj, index) => {
      //   returnImageObject[`img${index}`] = imgObj;
      // });
      // setFeatureData(returnImageObject);

      setShouldSubmit(false);
    } else {
      handleSetSubmitValues();
    }
  };

  if (shouldSubmit) handleSubmit();
  return (
    <div className="make-pricing">
      <div className="make-pricing__button-wrapper">
        <button
          className="make-pricing__add-form-button"
          onClick={handleFormAdd}
        >
          Add Form
        </button>
        <button onClick={handleSubmit}>Submit</button>
      </div>

      {forms}
    </div>
  );
};

export default MakePricing;
