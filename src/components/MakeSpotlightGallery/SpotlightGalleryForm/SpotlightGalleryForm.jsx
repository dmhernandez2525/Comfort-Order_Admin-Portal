import React, { useState, useEffect } from "react";
import { FileUpload, Input } from "@comfort-order/dry";

import "./SpotlightGalleryForm.scss";

const SpotlightGalleryForm = ({ handleFormAddValues, submitMyValues }) => {
  const [picUrl, setPicUrl] = useState("");
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (submitMyValues) {
      const allValues = { picUrl, comment };
      const submitValues = async () => {
        await handleFormAddValues(allValues);
      };
      submitValues();
    }
  };

  useEffect(handleSubmit, [submitMyValues]);

  return (
    <div>
      <div className="spotlight-gallery-form__header">FORM</div>
      <div>
        <div className="spotlight-gallery-form__main-inputs">
          <FileUpload
            label="Pic:"
            setImageUrl={setPicUrl}
            hasSubmitInput={false}
          />
          <Input
            label="Comment"
            onChange={(e) => setComment(e.target.value)}
            type="text"
          />
        </div>
      </div>
    </div>
  );
};

export default SpotlightGalleryForm;
