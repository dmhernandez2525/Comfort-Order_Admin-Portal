import React, { useState } from "react";

import SpotlightGalleryForm from "./SpotlightGalleryForm";

import "./MakeSpotlightGallery.scss";

const MakeSpotlightGallery = ({ setFeatureData }) => {
  const [forms, setForms] = useState([]);
  const [valuesAllFormValues, setAllFormValues] = useState([]);
  const [shouldSubmit, setShouldSubmit] = useState(false);

  const handleFormAddValues = async (values) => {
    await setAllFormValues((prevValue) => prevValue.concat(values));
  };

  const handleFormAdd = async () => {
    await setForms(
      forms.concat(
        <SpotlightGalleryForm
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
      const returnImageObject = {};
      valuesAllFormValues.forEach((imgObj, index) => {
        returnImageObject[`img${index}`] = imgObj;
      });
      setShouldSubmit(false);
      setFeatureData(returnImageObject);
    } else {
      handleSetSubmitValues();
    }
  };

  if (shouldSubmit) handleSubmit();
  return (
    <div className="spotlight-gallery">
      <div className="spotlight-gallery__button-wrapper">
        <button
          className="spotlight-gallery__add-form-button"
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

export default MakeSpotlightGallery;
