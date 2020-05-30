import React, { useState, useEffect, Component } from "react";

import MakeTeamSocialLinks from "./MakeTeamSocialLinks";

import "./MakeTeamForm.scss";

const MakeTeamForm = ({ handleFormAddValues, submitMyValues }) => {
  // peaces of state for this component
  const [pic, setPic] = useState("");
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");

  // peaces of state for lower component
  const [forms, setForms] = useState([]);
  const [valuesAllFormValues, setAllFormValues] = useState([]);
  const [shouldSubmit, setShouldSubmit] = useState(false);

  // Start logic for this component
  //
  //
  const handleSubmit = () => {
    if (submitMyValues) {
      const allValues = { pic, name, about, socialLinks: valuesAllFormValues };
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
        <MakeTeamSocialLinks
          key={forms.length}
          handleFormAddValues={handleLowerFormAddValues}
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

  const handleLowerSubmit = () => {
    if (shouldSubmit) {
      //  you can no return all of the data with from hear using
      //  the valuesAllFormValues peace of state
      let test = valuesAllFormValues;

      // after the first time you should not call agein
      setShouldSubmit(false);
    } else {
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
      <div>FORM</div>
      <div>
        <input
          value={pic}
          onChange={(e) => setPic(e.target.value)}
          type="text"
        />
        Pic
      </div>
      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
        />
        name
      </div>
      <div>
        <input
          value={about}
          onChange={(e) => setAbout(e.target.value)}
          type="text"
        />
        About
      </div>
      {/* End markdown for this component */}
      {/* Start markdown for lower component */}
      <div className="team-form__lower-inputs">
        <div className="team-form__button-wrapper">
          <button
            className="team-form__add-form-button"
            onClick={handleFormAdd}
          >
            Add SocialLink
          </button>
          <button onClick={handleLowerSubmit}>Submit</button>
        </div>

        {forms}
      </div>
      {/* End markdown for lower component */}
    </div>
  );
};

export default MakeTeamForm;
