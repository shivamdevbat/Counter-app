import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [inc, setInc] = useState(0);
  const [dec, setDec] = useState(0);

  function increment() {
    setCount(count + 1);
    setInc(inc + 1);
  }
  function decrement() {
    if (count == 0) return;
    setCount(count - 1);
    setDec(dec - 1);
  }

  function reset() {
    setCount(0);
  }
  return (
    <main className="bg-[#2e2e2e]  min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center">
        <p className="color-white text-center text-9xl text-white">{count}</p>
        <span className="text-gray-400 text-2xl">current count</span>
        <div className="m-5 flex items-center gap-4">
          <button
            className="w-14 h-14 rounded-xl bg-red-900/60 text-red-300 text-2xl flex items-center justify-center hover:bg-red-900 transition-colors"
            onClick={decrement}
          >
            −
          </button>

          <button
            className="w-14 h-14 rounded-xl bg-indigo-600 text-indigo-200 text-2xl flex items-center justify-center hover:bg-indigo-500 transition-colors"
            onClick={increment}
          >
            +
          </button>
        </div>
        <div className="flex items-center m-5">
          <button className="px-4 py-2 border border-white rounded-xl text-white" onClick={reset}>
            ⟲ Reset
          </button>
        </div>

        <div className="flex items-center gap-4 mt-4">
          <span className="text-green-300">{inc} increments</span>
          <span className="text-red-300">{dec} decrements</span>
          <span className="text-white">{count} net count</span>
        </div>
      </div>
    </main>
  );
}

export default App;
