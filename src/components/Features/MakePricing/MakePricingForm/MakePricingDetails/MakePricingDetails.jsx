import React, { useState, useEffect } from "react";

import { Input } from "@comfort-order/dry";

import "./MakePricingDetails.scss";

const MakePricingDetails = ({ handleFormAddValues, submitMyValues }) => {
  const [details, setDetails] = useState("");

  const handleSubmit = () => {
    if (submitMyValues) {
      const submitValues = async () => {
        await handleFormAddValues(details);
      };
      submitValues();
    }
  };

  useEffect(handleSubmit, [submitMyValues]);

  return (
    <div className="make-social-links">
      {/* <p className="make-social-links__header">Pricing Detail</p> */}
      <div className="make-social-links__input-wrapper">
        <div className="make-social-links__input">
          <Input
            label="Detail"
            onChange={(e) => setDetails(e.target.value)}
            type="text"
          />
        </div>
      </div>
    </div>
  );
};

export default MakePricingDetails;
