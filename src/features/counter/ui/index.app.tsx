import { CounterEntityDI } from "./index";
import { useCounterFeature } from "../model/index.feature";
import { CounterLayout } from "./CounterLayout";

export const CounterEntityApp = CounterEntityDI({
  useCounter: useCounterFeature,
  CounterLayout: CounterLayout,
});
