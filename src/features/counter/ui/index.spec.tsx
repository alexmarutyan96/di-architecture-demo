import { render, screen, fireEvent } from "@testing-library/react";
import { CounterEntityDI } from "./index";
import { injectPropsToHook } from "../../../util/test/injectPropsToHook";
import { useCounterInterface } from "../model/types";
import { condsReplace, diSubstitute } from "../../../util/di/logic";
import { useCounterFeature } from "../model/index.feature";
import {
  genTestPropsComponent,
  last,
} from "../../../util/test/checkPropsPropagate";

describe("Counter Entity: CounterEntity", () => {
  // Test 1: Using injectPropsToHook to test the entity
  const CounterEntityTest = injectPropsToHook<useCounterInterface>(
    (useCounter) =>
      diSubstitute(
        CounterEntityDI({
          useCounter: useCounterFeature,
          CounterLayout: () => <div>Mock Layout</div>,
        }),
        condsReplace(useCounterFeature, useCounter)
      )
  );

  it("should call the hook and propagate props correctly", () => {
    const mockHook = jest.fn().mockReturnValue({
      count: 42,
      increment: jest.fn(),
      decrement: jest.fn(),
      reset: jest.fn(),
    });

    const CounterEntityMock = CounterEntityDI({
      useCounter: mockHook,
      CounterLayout: () => <div>Test</div>,
    });

    render(<CounterEntityMock />);
    expect(mockHook).toHaveBeenCalled();
  });

  it("should propagate count to layout component", () => {
    const { propsList, Component: MockLayout } = genTestPropsComponent<{
      count: number;
      onIncrement: () => void;
      onDecrement: () => void;
      onReset: () => void;
    }>((props) => <div data-testid="mock">{props.count}</div>);

    render(
      <CounterEntityTest
        inject={{
          count: 99,
          increment: jest.fn(),
          decrement: jest.fn(),
          reset: jest.fn(),
        }}
      />
    );

    const CounterWithMock = CounterEntityDI({
      useCounter: () => ({
        count: 99,
        increment: jest.fn(),
        decrement: jest.fn(),
        reset: jest.fn(),
      }),
      CounterLayout: MockLayout,
    });

    render(<CounterWithMock />);

    expect(last(propsList.current)?.count).toBe(99);
  });

  it("should pass increment function to layout", () => {
    const increment = jest.fn();
    const { propsList, Component: MockLayout } = genTestPropsComponent<any>(
      () => <div>Test</div>
    );

    const CounterWithMock = CounterEntityDI({
      useCounter: () => ({
        count: 0,
        increment,
        decrement: jest.fn(),
        reset: jest.fn(),
      }),
      CounterLayout: MockLayout,
    });

    render(<CounterWithMock />);

    const lastProps = last(propsList.current);
    expect(lastProps?.onIncrement).toBe(increment);
  });
});
