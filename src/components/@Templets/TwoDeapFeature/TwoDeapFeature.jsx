import React, { useState } from "react";

import TwoDeapFeatureForm from "./TwoDeapFeatureForm";

import "./TwoDeapFeature.scss";

const TwoDeapFeature = ({ setFeatureData }) => {
  const [forms, setForms] = useState([]);
  const [valuesAllFormValues, setAllFormValues] = useState([]);
  const [shouldSubmit, setShouldSubmit] = useState(false);

  const handleFormAddValues = async (values) => {
    await setAllFormValues((prevValue) => prevValue.concat(values));
  };

  const handleFormAdd = async () => {
    await setForms(
      forms.concat(
        <TwoDeapFeatureForm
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
    <div className="test-feature">
      <div className="test-feature__button-wrapper">
        <button
          className="test-feature__add-form-button"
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

export default TwoDeapFeature;
