import * as React from "react";

export function injectPropsToHook<
  T extends (...args: any[]) => any,
  P extends object = {}
>(
  genComponent: (hookToReplace: () => ReturnType<T>) => React.FC<P>,
  wrapper?: (children: React.JSX.Element) => React.JSX.Element
) {
  const context = React.createContext<ReturnType<T>>({} as any);
  const Provider = context.Provider;
  const hookCall = jest.fn();
  const TestComponent = genComponent((...args) => {
    const props = React.useContext(context);
    hookCall.call(null, ...args);
    return props;
  });
  const Component = function TestComponentWrapper({
    inject,
    props,
  }: {
    inject: ReturnType<T>;
    props?: P;
  }) {
    if (wrapper) {
      return wrapper(
        <Provider value={inject}>
          <TestComponent {...(props as any)} />
        </Provider>
      );
    }
    return (
      <Provider value={inject}>
        <TestComponent {...(props as any)} />
      </Provider>
    );
  };
  Component.hookCall = hookCall;
  return Component as typeof Component & { hookCall: jest.Mock };
}
