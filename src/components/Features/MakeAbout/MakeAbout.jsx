import React, { useState } from "react";
import { FileUpload, Input } from "@comfort-order/dry";

import "./MakeAbout.scss";

const MakeAbout = ({ setFeatureData }) => {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [pic, setPic] = useState("");

  const handleSubmit = () => {
    setFeatureData({ about: { title, text, pic } });
  };

  return (
    <div>
      <div className="test-feature-form__header">FORM Name</div>
      <div>
        <div className="test-feature-form__main-inputs">
          <FileUpload
            className="team-form__fileupload"
            label="Pic:"
            setImageUrl={setPic}
            hasSubmitInput={false}
          />
          <Input
            label="Title"
            onChange={(e) => setTitle(e.target.value)}
            type="text"
          />
          <Input
            label="Text"
            onChange={(e) => setText(e.target.value)}
            type="text"
          />
        </div>
        <button onClick={handleSubmit}>Submit Values</button>
      </div>
    </div>
  );
};

export default MakeAbout;
