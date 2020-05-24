import React, { useState } from "react";
import { checkDomainName } from "../../util/apiCalls";
import classnames from "classnames";
import "./DomainName.scss";

const DomainName = () => {
  const [domainName, setDomainName] = useState("");
  const [message, setMessage] = useState("");

  const handlecheckDomainNameCall = async () => {
    const isDomainAvalable = await checkDomainName(domainName);
    await setMessage(isDomainAvalable.data.Availability);
  };
  return (
    <div className="domain">
      <p
        className={classnames({
          domain__message: true,
          domain__available: message === "AVAILABLE",
          "domain__not-available": message === "UNAVAILABLE",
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
