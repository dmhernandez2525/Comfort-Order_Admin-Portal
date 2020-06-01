import React, { useState, useEffect } from "react";
import { FileUpload, Input } from "@comfort-order/dry";
import "./MakeImageCarouselForm.scss";

const MakeImageCarouselForm = ({ handleFormAddValues, submitMyValues }) => {
  const [picUrl, setPicUrl] = useState("");
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");

  const handleSubmit = () => {
    if (submitMyValues) {
      const allValues = { picUrl, title, detail };
      const submitValues = async () => {
        await handleFormAddValues(allValues);
      };
      submitValues();
    }
  };

  useEffect(handleSubmit, [submitMyValues]);

  return (
    <div>
      <div className="make-pricing-form__header">Image Form</div>
      <div>
        <div className="make-pricing-form__main-inputs">
          <FileUpload
            label="Pic:"
            setImageUrl={setPicUrl}
            hasSubmitInput={false}
          />
          <Input
            label="Title"
            onChange={(e) => setTitle(e.target.value)}
            type="text"
          />
          <Input
            label="Detail"
            onChange={(e) => setDetail(e.target.value)}
            type="text"
          />
        </div>
      </div>
    </div>
  );
};

export default MakeImageCarouselForm;
