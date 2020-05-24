import React, { useState } from "react";
import { checkDomainName } from "../../util/apiCalls";
import classnames from "classnames";
import "./DomainName.scss";

const DomainName = () => {
  const [domainName, setDomainName] = useState("");
  const [message, setMessage] = useState("");

  const handlecheckDomainNameCall = async () => {
    const isDomainAvalable = await checkDomainName(domainName);
    await setMessage("Checking Now");

    await new Promise((resolve, reject) => {
      setTimeout(function () {
        resolve("Success!"); // Yay! Everything went well!
      }, 1000);
    });

    if (isDomainAvalable.data.code === "InvalidInput") {
      await setMessage("Invalid Input");
    } else {
      await setMessage(isDomainAvalable.data.Availability);
    }
  };
  return (
    <div className="domain">
      <p
        className={classnames({
          domain__message: true,
          domain__available: message === "AVAILABLE",
          "domain__not-available":
            message === "UNAVAILABLE" || message === "Invalid Input",
        })}
      >
        {message}
      </p>

      <div className="domain__form">
        <input
          value={domainName}
          onChange={(e) => setDomainName(e.target.value)}
        />
        <button onClick={handlecheckDomainNameCall}>
          Check If Domain Is Avalable
        </button>
      </div>
    </div>
  );
};

export default DomainName;
