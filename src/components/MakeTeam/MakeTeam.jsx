import React, { useState } from "react";

import MakeTeamForm from "./MakeTeamForm";

import "./MakeTeam.scss";

const MakeTeam = () => {
  const [forms, setForms] = useState([]);
  const [valuesAllFormValues, setAllFormValues] = useState([]);
  const [shouldSubmit, setShouldSubmit] = useState(false);

  const handleFormAddValues = async (values) => {
    await setAllFormValues((prevValue) => prevValue.concat(values));
  };

  const handleFormAdd = async () => {
    await setForms(
      forms.concat(
        <MakeTeamForm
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
      let test = valuesAllFormValues;
      debugger;
      //  you can no return all of the data with from hear using
      //  the valuesAllFormValues peace of state
    } else {
      handleSetSubmitValues();
    }
  };

  if (shouldSubmit) handleSubmit();

  return (
    <div className="make-team">
      <div className="make-team__button-wrapper">
        <button className="make-team__add-form-button" onClick={handleFormAdd}>
          Add Team Member
        </button>
        <button onClick={handleSubmit}>Submit</button>
      </div>

      {forms}
    </div>
  );
};

export default MakeTeam;

// EXAMPLE INPUT
//   data:{
//     member1: {
//         pic:"https://ca.slack-edge.com/TL86V04VD-UL6LL1UJC-e8394a6f6209-48",
//         name: "Tom",
//         about: "Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt.",
//         socialLinks: {
//              facebook:{
//                  url:"https://www.facebook.com",
//              },
//              instagram:{
//                  url:"https://www.instagram.com",
//              },
//              linkedin:{
//                  url:"https://www.linkedin.com",
//              }
//          },
//
//     },
// }
