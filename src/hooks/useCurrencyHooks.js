import { useState, useEffect } from "react";

const useCurrencyHooks = (currency) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    let url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`;
    fetch(url)
      .then((response) => response.json())
      .then((res) => {
        setData(res);
      })
      .catch((error) => console.error("Error fetching currency data:", error));
  }, []);

  return data;
};

export default useCurrencyHooks;
