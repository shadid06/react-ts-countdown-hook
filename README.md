# React Countdown Hook

A simple and lightweight React hook for creating countdown timers.

[![npm version](https://badge.fury.io/js/react-ts--countdown-hook.svg)](https://badge.fury.io/js/react-ts--countdown-hook)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/shamim-hasnain/)
[![twitter](https://img.shields.io/badge/twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://x.com/hasnain_bd)
[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://buymeacoffee.com/hasnain.dev)

## Features

- Easy to use
- Start, stop, and reset functionality
- Time formatted as `mm:ss`
- Written in TypeScript

## Installation

```bash
npm install react-ts-countdown-hook
```

or

```bash
yarn add react-ts-countdown-hook
```

## Usage

Here's a basic example of how to use the `useCountdown` hook in your React component:

```jsx
import React from "react";
import { useCountdown } from "react-ts-countdown-hook";

const App = () => {
  const { seconds, formatted, isActive, start, stop, reset } = useCountdown(60);

  return (
    <div>
      <h1>Countdown: {formatted}</h1>
      <p>Total seconds remaining: {seconds}</p>
      <p>Timer is {isActive ? "running" : "stopped"}</p>
      <button onClick={start} disabled={isActive}>
        Start
      </button>
      <button onClick={stop} disabled={!isActive}>
        Stop
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default App;
```

## API

### `useCountdown(initialSeconds: number)`

The hook takes one optional argument:

- `initialSeconds` (optional): The initial time for the countdown in seconds. Defaults to `120`.

### Return Values

The hook returns an object with the following properties:

- `seconds`: The current time of the countdown in seconds.
- `formatted`: The current time formatted as a `mm:ss` string.
- `isActive`: A boolean that is `true` when the countdown is running.
- `start()`: A function to start the countdown.
- `stop()`: A function to stop the countdown.
- `reset()`: A function to reset the countdown to its initial value.

## License

This project is licensed under the MIT License.
If you find this project useful, please consider giving it a star on GitHub.
