
import { useState } from 'react';
import './App.css';

export default function App() {
  const [display, setDisplay] = useState('0');

  const buttons = [
    'AC', 'DEL', '%', '÷',
    '7', '8', '9', '×',
    '4', '5', '6', '−',
    '1', '2', '3', '+',
    '00', '0', '.', '='
  ];

  function handleClick(value) {

    if (value === 'AC') {
      setDisplay('0');
      return;
    }

    if (value === 'DEL') {
      setDisplay(
        display.length <= 1
          ? '0'
          : display.slice(0, -1)
      );
      return;
    }

    if (value === '=') {
      try {
        const expression = display
          .replaceAll('×', '*')
          .replaceAll('÷', '/')
          .replaceAll('−', '-')
          .replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
          setDisplay('Error');
          return;
        }

        const result = Function(
          '"use strict"; return (' + expression + ')'
        )();

        setDisplay(
          Number.isFinite(result)
            ? String(Number(result.toFixed(8)))
            : 'Error'
        );

      } catch {
        setDisplay('Error');
      }

      return;
    }

    if (display === 'Error') {
      setDisplay(value);
      return;
    }

    if (display === '0') {
      setDisplay(value === '.' ? '0.' : value);
      return;
    }

    const operators = ['+', '−', '×', '÷', '%'];

    if (operators.includes(value)) {
      if (operators.includes(display.slice(-1))) {
        setDisplay(display.slice(0, -1) + value);
        return;
      }
    }

    if (value === '.') {
      const currentNumber = display.split(/[+−×÷]/).pop();

      if (currentNumber.includes('.')) {
        return;
      }
    }

    setDisplay(display + value);
  }

  return (
    <div className="page">

      <header className="header">
        <h2>✦ NOVACALC</h2>
        <span>SMART CALCULATOR</span>
      </header>

      <section className="hero">
        <p>EVERYDAY MATHEMATICS</p>

        <h1>
          Simple <span>Calculator.</span>
        </h1>

        <h3>Calculate anything, anytime.</h3>
      </section>

      <div className="calculator">

        <div className="calc-title">
          <span>STANDARD</span>
          <span className="ready">● READY</span>
        </div>

        <div className="screen">
          <p>YOUR RESULT</p>

          <div className="display">
            {display}
          </div>
        </div>

        <div className="keypad">

          {buttons.map((button) => (
            <button
              key={button}
              onClick={() => handleClick(button)}
              className={
                button === '='
                  ? 'key equals'
                  : ['AC', 'DEL', '%'].includes(button)
                  ? 'key special'
                  : ['÷', '×', '−', '+'].includes(button)
                  ? 'key operator'
                  : 'key'
              }
            >
              {button}
            </button>
          ))}

        </div>

        <p className="tip">
          Use AC to clear your calculation
        </p>

      </div>

      <footer>
        <p>Designed & Developed by</p>

        <h3>DHAMINI S</h3>

        <p>Register Number: 212224040064</p>

        <small>REACT • CSS • JAVASCRIPT</small>
      </footer>

    </div>
  );
}
