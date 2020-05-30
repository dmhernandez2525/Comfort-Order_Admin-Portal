import React, { useState } from "react";
import { AccordionSingle } from "@comfort-order/dry";
import MakeTeamForm from "./MakeTeamForm";

import "./MakeTeam.scss";

const MakeTeam = ({ setFeatureData }) => {
  const [forms, setForms] = useState([]);
  const [valuesAllFormValues, setAllFormValues] = useState([]);
  const [shouldSubmit, setShouldSubmit] = useState(false);

  const handleFormAddValues = async (values) => {
    await setAllFormValues((prevValue) => prevValue.concat(values));
  };

  const handleFormAdd = async () => {
    await setForms(
      forms.concat(
        <AccordionSingle text={`Employee Number ${forms.length + 1}`}>
          <MakeTeamForm
            key={forms.length}
            handleFormAddValues={handleFormAddValues}
            submitMyValues={false}
          />
        </AccordionSingle>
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
      let allMembers = {};

      test.forEach((member, index) => {
        let socialLinks = {};

        member.socialLinks.forEach((socialLinkObject) => {
          let socalName = Object.keys(socialLinkObject)[0];
          socialLinks[socalName] = socialLinkObject[socalName];
        });

        allMembers[`member${index}`] = {
          pic: member.pic,
          name: member.name,
          about: member.about,
          socialLinks: socialLinks,
        };
      });
      setShouldSubmit(false);
      setFeatureData(allMembers);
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
