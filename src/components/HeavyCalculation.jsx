import React, { useState, useMemo } from "react";

const factorial = (n) => {
  console.log("⚙️ Обчислюємо факторіал...");
  if (n <= 1) return 1;
  return n * factorial(n - 1);
};

const HeavyCalculation = () => {
  const [number, setNumber] = useState(10);
  const [dark, setDark] = useState(false);

  // useMemo — кешує результат факторіала, щоб не рахувати заново при кожній зміні теми
  const fact = useMemo(() => factorial(number), [number]);

  const themeStyle = {
    backgroundColor: dark ? "#222" : "#f5f5f5",
    color: dark ? "#fff" : "#000",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "30px",
    transition: "0.3s",
  };

  return (
    <div style={themeStyle}>
      <h2>Важке обчислення (factorial)</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <button onClick={() => setDark((prev) => !prev)}>
        Змінити тему
      </button>

      <p>Результат факторіалу: <b>{fact}</b></p>
    </div>
  );
};

export default HeavyCalculation;