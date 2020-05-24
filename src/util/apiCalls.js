import axios from "axios";

export const checkDomainName = (name) => {
  const url = "http://localhost:5000/api/check";
  const isDomainAvalable = axios.get(url, {
    params: {
      name,
    },
  });
  return isDomainAvalable;
};
