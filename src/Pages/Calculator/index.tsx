import React, { useState } from "react";
import "./style.scss";

const DIGIT_KEYS = [
  { value: "7", label: "7" },
  { value: "8", label: "8" },
  { value: "9", label: "9" },
  { value: "4", label: "4" },
  { value: "5", label: "5" },
  { value: "6", label: "6" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "0", label: "0", className: "key-0" },
  { value: ".", label: "." }
];

const OPERATOR_KEYS = [
  { value: "/", label: "/" },
  { value: "*", label: "*" },
  { value: "-", label: "-" },
  { value: "+", label: "+" }
];

const FUNCTION_KEYS = [
  { value: "clear", label: "C" }
];

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [waiting, setWaiting] = useState(false);

  const inputNum = (num) => {
    if (waiting) {
      setDisplay(num);
      setWaiting(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const clear = () => {
    setDisplay("0");
    setPrev(null);
    setOp(null);
    setWaiting(false);
  };

  const doOp = (nextOp) => {
    const input = parseFloat(display);
    if (prev === null) {
      setPrev(input);
    } else if (op) {
      const result = calc(prev, input, op);
      setDisplay(String(result));
      setPrev(result);
    }
    setWaiting(true);
    setOp(nextOp);
  };

  const calc = (a, b, operation) => {
    switch (operation) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return a / b;
      default: return b;
    }
  };

  const equals = () => {
    const input = parseFloat(display);
    if (prev !== null && op) {
      const result = calc(prev, input, op);
      setDisplay(String(result));
      setPrev(null);
      setOp(null);
      setWaiting(true);
    }
  };

  return (
    <div className="calculator">
      <div className="calculator-display">{display}</div>
      
      <div className="calculator-keypad">
        <div className="input-keys">
          <div className="function-keys">
            {FUNCTION_KEYS.map(key => (
              <button key={key.value} onClick={clear}>
                {key.label}
              </button>
            ))}
          </div>
          
          <div className="digit-keys">
            {DIGIT_KEYS.map(key => (
              <button 
                key={key.value} 
                className={key.className || ''}
                onClick={() => inputNum(key.value)}
              >
                {key.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="operator-keys">
          {OPERATOR_KEYS.map(key => (
            <button key={key.value} onClick={() => doOp(key.value)}>
              {key.label}
            </button>
          ))}
          <button onClick={equals}>=</button>
        </div>
      </div>
    </div>
  );
}