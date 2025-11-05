import React from "react";

// React.memo — запобігає зайвим ререндерам
const NumberList = React.memo(({ numbers }) => {
  console.log("🔁 Ререндер NumberList");

  return (
    <div className="list-block">
      <h2>Список чисел:</h2>
      <ul>
        {numbers.map((num, i) => (
          <li key={i}>{num}</li>
        ))}
      </ul>
    </div>
  );
});

export default NumberList;