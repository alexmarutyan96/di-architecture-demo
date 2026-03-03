import React from "react";
import { di } from "../../../util/di/logic";
import { useCounterInterface } from "../model/types";

interface CounterLayoutProps {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}

export const CounterEntityDI = di(
  ({
    useCounter,
    CounterLayout,
  }: {
    useCounter: useCounterInterface;
    CounterLayout: React.FC<CounterLayoutProps>;
  }) =>
    function CounterEntity() {
      const { count, increment, decrement, reset } = useCounter();

      return (
        <CounterLayout
          count={count}
          onIncrement={increment}
          onDecrement={decrement}
          onReset={reset}
        />
      );
    }
);
