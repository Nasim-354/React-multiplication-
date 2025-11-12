import React, { useState } from "react";

const MTable = () => {
  const [Multiplication, setMultiplication] = useState([]);
  const [IValue, setIValue] = useState("");

  const handelSubmit = (e) => {
    e.preventDefault();
   
    let table = [];
    for (let i = 1; i <= 10; i++) {
      table.push(`${IValue} * ${i}= ${IValue * i}`);
    }
     setMultiplication(table);

    setIValue("");
  };
  return (
    <div>
      <form onSubmit={handelSubmit}>
        <input
          type="tel"
          name=""
          id=""
          onChange={(e) => setIValue(e.target.value)}
        />
        <button type="submit">Multiplication</button>
      </form>
      <hr />
      <h1>Multiplication for table:</h1>
      {Multiplication.map((multi, id) => {
        return (
          <article key={id}>
            <p>{multi}</p>
          </article>
        );
      })}
    </div>
  );
};

export default MTable;
