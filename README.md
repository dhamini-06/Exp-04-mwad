# Ex04 Simple Calculator - React Project

## Date:08-12-2026

## Name : DHAMINI S
## Reg No : 212224040064

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

App.jsx
```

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
```
App.css

```

@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Manrope', sans-serif;
  background: #101323;
  color: white;
}

.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 25px 20px;
  background: radial-gradient(circle at top, #25264a, #101323 65%);
}

.header {
  width: min(100%, 950px);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h2 {
  color: #a78bfa;
  font-size: 19px;
  letter-spacing: 2px;
}

.header span {
  color: #9298b0;
  font-size: 10px;
  letter-spacing: 2px;
}

.hero {
  text-align: center;
  margin: 45px 0 28px;
}

.hero p {
  color: #a78bfa;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 3px;
  margin-bottom: 12px;
}

.hero h1 {
  font-size: clamp(30px, 5vw, 45px);
  font-weight: 800;
}

.hero h1 span {
  color: #a78bfa;
}

.hero h3 {
  color: #969bb3;
  font-size: 13px;
  font-weight: 400;
  margin-top: 10px;
}

.calculator {
  width: min(100%, 355px);
  padding: 20px;
  border: 1px solid #414565;
  border-radius: 22px;
  background: linear-gradient(145deg, #262944, #191c30);
  box-shadow: 0 25px 60px #00000066;
}

.calc-title {
  display: flex;
  justify-content: space-between;
  color: #969bb3;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  margin-bottom: 15px;
}

.ready {
  color: #69d9a3;
}

.screen {
  height: 115px;
  background: #101426;
  border: 1px solid #363c5b;
  border-radius: 14px;
  padding: 15px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-end;
  overflow: hidden;
}

.screen p {
  color: #777f9d;
  font-size: 9px;
  letter-spacing: 2px;
}

.display {
  width: 100%;
  text-align: right;
  color: white;
  font-family: 'DM Mono', monospace;
  font-size: 32px;
  margin-top: 10px;
  overflow-x: auto;
  white-space: nowrap;
}

.keypad {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 17px;
}

.key {
  height: 55px;
  border: 1px solid #414663;
  border-radius: 11px;
  background: #303550;
  color: white;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;
}

.key:hover {
  background: #454b70;
  transform: translateY(-2px);
}

.key:active {
  transform: scale(0.95);
}

.special {
  background: #3d315d;
  color: #c4aaff;
  border-color: #65518d;
  font-size: 13px;
}

.operator {
  background: #352b50;
  color: #b69cff;
  font-size: 21px;
}

.equals {
  background: #9569ec;
  color: white;
  border-color: #a17af0;
  font-size: 23px;
}

.equals:hover {
  background: #aa86fa;
}

.tip {
  color: #858ba6;
  font-size: 10px;
  text-align: center;
  margin-top: 17px;
}

footer {
  text-align: center;
  margin-top: auto;
  padding-top: 35px;
}

footer p {
  color: #969bb3;
  font-size: 11px;
  margin: 5px;
}

footer h3 {
  color: #b69cff;
  font-size: 17px;
  letter-spacing: 2px;
}

footer small {
  display: block;
  color: #646c89;
  font-size: 9px;
  letter-spacing: 2px;
  margin-top: 12px;
}

@media (max-width: 400px) {
  .calculator {
    padding: 14px;
  }

  .keypad {
    gap: 7px;
  }

  .key {
    height: 50px;
  }

  .hero {
    margin-top: 35px;
  }
}

```



## OUTPUT

![alt text](web.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.