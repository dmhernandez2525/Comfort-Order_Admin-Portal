import React, { useState } from "react";
import { AccordionSingle } from "@comfort-order/dry";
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
        <AccordionSingle text={`Price Number ${forms.length + 1}`}>
          <MakePricingForm
            key={forms.length}
            handleFormAddValues={handleFormAddValues}
            submitMyValues={false}
          />
        </AccordionSingle>
      )
    );
  };

  const handleSetSubmitValues = async () => {
    let testClone = forms.map((formCom, i) => {
      let testprops = Object.assign({}, formCom.props.children.props);
      testprops.submitMyValues = true;
      return (
        <AccordionSingle
          id={formCom.props.id}
          key={`Price Number${i + 1}`}
          text={formCom.props.text}
        >
          {React.cloneElement(formCom.props.children, testprops)}
        </AccordionSingle>
      );
    });
    await setForms(testClone);
    await setShouldSubmit(true);
  };

  const handleSubmit = () => {
    if (shouldSubmit) {
      const returnSlideObject = {};
      valuesAllFormValues.forEach((slideObj, index) => {
        returnSlideObject[`price${index}`] = slideObj;
      });
      setShouldSubmit(false);
      setFeatureData(returnSlideObject);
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
          Add Price
        </button>
        <button onClick={handleSubmit}>Submit</button>
      </div>

      {forms}
    </div>
  );
};

export default MakePricing;
// EXAMPLE INPUT
//   data:{
//     row1: {
//         name: "Free",
//         price: 0,
//         details: [
//             "Curabitur eu eros et risus rutrum elementum.",
//             "Phasellus a quam lobortis magna viverra tempus.",
//             "Sed dictum nibh porttitor aliquet pulvinar.",
//             "Pellentesque vestibulum erat eu ex laoreet volutpat.",
//         ]
//     },
//     row2: {
//         name: "Plus",
//         price: 9,
//         details: [
//             "Curabitur eu eros et risus rutrum elementum.",
//             "Phasellus a quam lobortis magna viverra tempus.",
//             "Sed dictum nibh porttitor aliquet pulvinar.",
//             "Pellentesque vestibulum erat eu ex laoreet volutpat.",
//             "Nam tempor ex auctor nunc gravida, vel facilisis eros sagittis.",
//             "Nullam quis eros ac eros cursus tempor a quis lorem.",
//         ]
//     },
//     row3: {
//         name: "Pro",
//         price: 20,
//         details: [
//             "Curabitur eu eros et risus rutrum elementum.",
//             "Phasellus a quam lobortis magna viverra tempus.",
//             "Sed dictum nibh porttitor aliquet pulvinar.",
//             "Pellentesque vestibulum erat eu ex laoreet volutpat.",
//             "Nam tempor ex auctor nunc gravida, vel facilisis eros sagittis.",
//             "Nullam quis eros ac eros cursus tempor a quis lorem.",
//             "Proin vel nisi sed mauris tristique tincidunt vulputate sit amet nulla.",
//             "Phasellus vulputate nisi in libero euismod, lacinia mattis ligula cursus.",
//             "Donec porta enim vitae mollis bibendum.",
//             "Fusce in erat id diam porttitor pellentesque et non tortor."
//         ]
//     }
// }
