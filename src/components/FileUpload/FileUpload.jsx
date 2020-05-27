import React, { useState } from "react";
const axios = require("axios");

const FileUpload = ({ uploadUrl, uploadFileName, hasSubmitInput }) => {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");

  const onFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append({ uploadFileName }, file);
    const config = {
      headers: {
        "content-type": "multipart/form-data",
      },
    };
    axios
      .post(uploadUrl, formData, config)
      .then(async (response) => {
        await setUrl(response.data.data.Location);
        alert("The file is successfully uploaded");
      })
      .catch((error) => {});
  };
  const onChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <div>
      {hasSubmitInput ? (
        <form onSubmit={onFormSubmit}>
          <h1>File Upload</h1>
          <input type="file" name={uploadFileName} onChange={onChange} />
          <button type="submit">Upload</button>
          <img src={url} alt="" />
        </form>
      ) : (
        <form onSubmit={onFormSubmit}>
          <h1>File Upload</h1>
          <input type="file" name={uploadFileName} onChange={onChange} />
          <button type="submit">Upload</button>
          <img src={url} alt="" />
        </form>
      )}
    </div>
  );
};

FileUpload.defaultProps = {
  uploadUrl: "http://localhost:5000/upload",
  uploadFileName: "myImage",
  hasSubmitInput: true,
};
export default FileUpload;
