import React, { useState } from "react";
import { checkDomainName } from "../../util/apiCalls";

import "./DomainName.scss";

const DomainName = () => {
  const [domainName, setDomainName] = useState("");

  const handlecheckDomainNameCall = async () => {
    const isDomainAvalable = await checkDomainName(domainName);
    debugger;
  };
  return (
    <div className="domain">
      <input
        value={domainName}
        onChange={(e) => setDomainName(e.target.value)}
      />
      <button onClick={handlecheckDomainNameCall}>
        Check If Domain Is Avalable
      </button>
    </div>
  );
};

export default DomainName;
