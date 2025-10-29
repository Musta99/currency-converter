import Card from "./components/Card.jsx";
import { useState, useEffect } from "react";
import InputBox from "./components/InputBox.jsx";
import useCurrencyHooks from "./hooks/useCurrencyHooks.js";

function App() {
  const [fromCurrency, setFromCurrency] = useState("usd");
  const [toCurrency, setToCurrency] = useState("bdt");
  const [toAmount, setToAmount] = useState(0);
  const [fromAmount, setFromAmount] = useState(1);

  const data = useCurrencyHooks("usd");
  const values = data?.usd || {};
  const currencyKeys = Object.keys(values);

  useEffect(() => {
    if (values && values[toCurrency]) {
      const rate = values[toCurrency];
      setToAmount((fromAmount * rate).toFixed(2));
    }
  }, [fromAmount, fromCurrency, toCurrency, values]);

  const handleConvert = () => {
    if (values && values[toCurrency]) {
      const rate = values[toCurrency];
      setToAmount((fromAmount * rate).toFixed(2));
    }
  };

  return (
    <>
      <div className="w-full h-screen flex">
        <div className="w-1/2 h-full flex items-center justify-center">
          <img
            className="h-96 w-1/2 object-cover rounded-lg"
            src="https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg"
            alt="Currency Image"
          />
        </div>
        <div className="w-1/2 h-full flex items-center justify-center">
          <div className="bg-amber-50 w-full h-1/2 mx-24 rounded-4xl flex flex-col items-center justify-center p-14">
            <InputBox
              label={"From"}
              amount={fromAmount}
              onAmountChange={(amount) => setFromAmount(amount)}
              currencyOptions={currencyKeys}
              className="w-full"
              selectCurrency={fromCurrency}
              onCurrencyChange={(currency) => {
                setFromCurrency(currency);
              }}
            />

            <br />

            <InputBox
              label={"To"}
              amount={toAmount}
              currencyOptions={currencyKeys}
              className="w-full "
              selectCurrency={toCurrency}
              onCurrencyChange={(currency) => {
                setToCurrency(currency);
              }}
            />

            <br />

            <button
              onClick={handleConvert}
              className="p-6 border-2 border-amber-300 rounded-lg bg-amber-200 font-semibold hover:bg-amber-300 hover:border-amber-400 transition-all"
            >
              Convert {fromCurrency} to {toCurrency}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
