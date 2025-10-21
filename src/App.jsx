import "./App.css";
import { useState } from "react";
import calculateChange from "./Math";

const defaultOutput = {
  total: "0.00"
};

function App() {
  let [amountDue, setAmountDue] = useState("");
  let [amountReceived, setAmountReceived] = useState("");
  let [output, setOutput] = useState(defaultOutput);

  function handleClick() {
    let result = calculateChange(Number(amountReceived), Number(amountDue));
    return setOutput(result);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-simple-dark">
      <h1 className="text-6xl font-bold text-center bg-clip-text text-transparent animate-money bg-repeat whitespace-nowrap text-outline">
        Change Calculator
      </h1>

      <div
        className="w-96 text-center p-8 mx-auto mt-20 bg-gray-400 backdrop-blur-md 
                rounded-3xl shadow-[0_15px_35px_rgba(0,0,0,0.3)] 
                border border-white/30"
      >
        <input
          type="number"
          placeholder="Amount Due"
          data-testid="amountDue"
          value={amountDue}
          onChange={(event) => setAmountDue(event.target.value)}
          className="
    w-64 px-5 py-3
    bg-white/20 backdrop-blur-md border border-white/30
    text-white placeholder-white/60
    rounded-2xl
    shadow-[0_10px_25px_rgba(0,0,0,0.2)]
    focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent
    transition-all duration-400 ease-in-out
    hover:scale-105 hover:shadow-[0_15px_35px_rgba(0,0,0,0.3)]
  "
        />
        <input
          type="number"
          placeholder="Amount Received"
          data-testid="amountReceived"
          value={amountReceived}
          onChange={(event) => setAmountReceived(event.target.value)}
          className="
    w-64 px-5 py-3
    bg-white/20 backdrop-blur-md border border-white/30
    text-white placeholder-white/60
    rounded-2xl
    shadow-[0_10px_25px_rgba(0,0,0,0.2)]
    focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent
    transition-all duration-400 ease-in-out
    hover:scale-105 hover:shadow-[0_15px_35px_rgba(0,0,0,0.3)]
  "
        />
      </div>
      <button
        onClick={handleClick}
        data-testid="calculate"
        className="
  mt-4 w-64 py-3 rounded-2xl font-semibold
  bg-white/20 backdrop-blur-md border border-white/30
  text-white shadow-[0_10px_25px_rgba(0,0,0,0.2)]
  transition-all duration-300
  hover:bg-white/30 hover:shadow-[0_15px_35px_rgba(255,215,0,0.5)]
  hover:ring-2 hover:ring-yellow-400 hover:scale-105  cursor-pointer
"
      >
        Calculate
      </button>

      <output
        data-testid="output"
        key={JSON.stringify(output)}
        className="mt-6 p-6 w-96 bg-white/20 backdrop-blur-md rounded-2xl
             shadow-[0_15px_35px_rgba(0,0,0,0.3)] text-gray-100 font-mono text-lg
             opacity-0 animate-fadeIn transition-all duration-1000
             hover:scale-105 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
      >
        {output.moreMoney ? (
          <p>{output.moreMoney}</p>
        ) : (
          <>
            <p>{`The total change due is $${output.total}.`}</p>
            {Object.entries(output)
              .filter(([key]) => key !== "total")
              .map(([key, value]) => (
                <p key={key} data-testid={key.toLowerCase()}>
                  {key}: <span className="text-yellow-400">{value}</span>
                </p>
              ))}
          </>
        )}
      </output>
    </div>
  );
}

export default App;
