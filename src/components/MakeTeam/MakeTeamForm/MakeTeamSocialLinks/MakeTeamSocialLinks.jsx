import React, { useState, useEffect } from "react";

import "./MakeTeamSocialLinks.scss";

const MakeTeamSocialLinks = ({ handleFormAddValues, submitMyValues }) => {
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = () => {
    if (submitMyValues) {
      const allValues = { url, name };
      const submitValues = async () => {
        await handleFormAddValues(allValues);
      };
      submitValues();
    }
  };

  useEffect(handleSubmit, [submitMyValues]);

  return (
    <div>
      <div>FORM</div>
      <div>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          type="text"
        />
        Url
      </div>
      <div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
        />
        name of co
      </div>
    </div>
  );
};

export default MakeTeamSocialLinks;
