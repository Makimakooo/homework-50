import React, { useState, useCallback } from "react";
import NumberList from "./components/NumberList";
import HeavyCalculation from "./components/HeavyCalculation";
import "./index.css";

const App = () => {
  const [numbers, setNumbers] = useState([1, 2, 3]);
  const [inputValue, setInputValue] = useState("");

  // useCallback — мемоізуємо функцію, щоб NumberList не ререндерився дарма
  const addNumber = useCallback(() => {
    if (!inputValue) return;
    setNumbers((prev) => [...prev, Number(inputValue)]);
    setInputValue("");
  }, [inputValue]);

  return (
    <div className="container">
      <h1>Демонстрація мемоізації в React 🧠</h1>

      <div className="input-block">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Введіть число"
        />
        <button onClick={addNumber}>Додати</button>
      </div>

      <NumberList numbers={numbers} />
      <HeavyCalculation />
    </div>
  );
};

export default App;