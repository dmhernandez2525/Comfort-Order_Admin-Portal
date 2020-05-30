import React, { useState, useEffect } from "react";

import { Select, Input } from "@comfort-order/dry";

import "./MakeTeamSocialLinks.scss";

const MakeTeamSocialLinks = ({ handleFormAddValues, submitMyValues }) => {
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (submitMyValues) {
      const allValues = { [name]: { url } };
      const submitValues = async () => {
        await handleFormAddValues(allValues);
      };
      submitValues();
    }
  };

  useEffect(handleSubmit, [submitMyValues]);

  return (
    <div className="make-social-links">
      <p className="make-social-links__header">Social Media Link</p>
      <div className="make-social-links__input-wrapper">
        <div className="make-social-links__input">
          <Input
            label="Profile Url"
            onChange={(e) => setUrl(e.target.value)}
            type="text"
          />

          <Select
            onClick={(value) => console.log(value)}
            onChange={(value) => setName(value)}
            children={{
              facebook: "facebook",
              linkedin: "linkedin",
              twitter: "twitter",
              youtube: "youtube",
              instagram: "instagram",
              skype: "skype",
              pinterest: "pinterest",
              reddit: "reddit",
              pr: "pr",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default MakeTeamSocialLinks;
