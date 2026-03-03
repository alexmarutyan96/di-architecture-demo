import { useState } from "react";
import { useCounterInterface } from "./types";

export const useCounterFeature: useCounterInterface = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return {
    count,
    increment,
    decrement,
    reset,
  };
};
