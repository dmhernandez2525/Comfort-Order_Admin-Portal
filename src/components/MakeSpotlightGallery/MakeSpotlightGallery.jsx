import React, { useState } from "react";

import SpotlightGalleryForm from "./SpotlightGalleryForm";

import "./MakeSpotlightGallery.scss";

const MakeSpotlightGallery = () => {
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

// EXAMPLE INPUT
//   data:{
//     img1: {
//         picUrl:"https://ca.slack-edge.com/TL86V04VD-UL6LL1UJC-e8394a6f6209-48",
//         comment: "Curabitur eu eros et risus rutrum elementum.Phasellus a quam lobortis magna viverra tempus.Sed dictum nibh porttitor aliquet pulvinar.Pellentesque vestibulum erat eu ex laoreet volutpat."
//     },
//     img2: {
//         picUrl:"https://ca.slack-edge.com/TL86V04VD-UL6LL1UJC-e8394a6f6209-48",
//         comment: "Curabitur eu eros et risus rutrum elementum.Phasellus a quam lobortis magna viverra tempus.Sed dictum nibh porttitor aliquet pulvinar.Pellentesque vestibulum erat eu ex laoreet volutpat."
//     },
//     img3: {
//         picUrl:"https://ca.slack-edge.com/TL86V04VD-UL6LL1UJC-e8394a6f6209-48",
//         comment: "Curabitur eu eros et risus rutrum elementum.Phasellus a quam lobortis magna viverra tempus.Sed dictum nibh porttitor aliquet pulvinar.Pellentesque vestibulum erat eu ex laoreet volutpat."
//     }
// }
