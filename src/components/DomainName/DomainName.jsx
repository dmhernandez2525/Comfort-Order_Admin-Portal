import React, { useState } from "react";
import { checkDomainName } from "../../util/apiCalls";
import classnames from "classnames";
import "./DomainName.scss";

const DomainName = () => {
  const [domainName, setDomainName] = useState("");
  const [message, setMessage] = useState("");

  const handlecheckDomainNameCall = async () => {
    const isDomainAvalable = await checkDomainName(domainName);
    setMessage(isDomainAvalable.data.Availability);
  };
  return (
    <div className="domain">
      <input
        value={domainName}
        onChange={(e) => setDomainName(e.target.value)}
      />
      <p
        className={classnames({
          domain__message: true,
          domain__available: message === "AVAILABLE",
          "domain__not-available": message === "NOTAVAILABLE",
        })}
      >
        {message}
      </p>
      <button onClick={handlecheckDomainNameCall}>
        Check If Domain Is Avalable
      </button>
    </div>
  );
};

export default DomainName;
