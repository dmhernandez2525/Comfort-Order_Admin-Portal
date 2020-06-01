import React, { useState } from "react";

import ImageCarouselForm from "./MakeImageCarouselForm";

import "./MakeImageCarousel.scss";

const MakeImageCarousel = ({ setFeatureData }) => {
  const [forms, setForms] = useState([]);
  const [valuesAllFormValues, setAllFormValues] = useState([]);
  const [shouldSubmit, setShouldSubmit] = useState(false);

  const handleFormAddValues = async (values) => {
    await setAllFormValues((prevValue) => prevValue.concat(values));
  };

  const handleFormAdd = async () => {
    await setForms(
      forms.concat(
        <ImageCarouselForm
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
      const returnSlideObject = {};
      valuesAllFormValues.forEach((slideObj, index) => {
        returnSlideObject[`slide${index}`] = slideObj;
      });
      setFeatureData(returnSlideObject);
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
          Add Image
        </button>
        <button onClick={handleSubmit}>Submit</button>
      </div>

      {forms}
    </div>
  );
};

export default MakeImageCarousel;
// EXAMPLE INPUT
//   data:{
//     slide1: {
//         picUrl:"https://ca.slack-edge.com/TL86V04VD-UL6LL1UJC-e8394a6f6209-48",
//         title: "Hey",
//         detail: "Curabitur eu eros et risus rutrum elementum.Phasellus a quam lobortis magna viverra tempus.Sed dictum nibh porttitor aliquet pulvinar.Pellentesque vestibulum erat eu ex laoreet volutpat."
//     },
//     slide2: {
//         picUrl:"https://ca.slack-edge.com/TL86V04VD-UL6LL1UJC-e8394a6f6209-48",
//         title: "Hey",
//         detail: "Curabitur eu eros et risus rutrum elementum.Phasellus a quam lobortis magna viverra tempus.Sed dictum nibh porttitor aliquet pulvinar.Pellentesque vestibulum erat eu ex laoreet volutpat."
//     },
//     slide3: {
//         picUrl:"https://ca.slack-edge.com/TL86V04VD-UL6LL1UJC-e8394a6f6209-48",
//         title: "Hey",
//         detail: "Curabitur eu eros et risus rutrum elementum.Phasellus a quam lobortis magna viverra tempus.Sed dictum nibh porttitor aliquet pulvinar.Pellentesque vestibulum erat eu ex laoreet volutpat."
//     }
// }
