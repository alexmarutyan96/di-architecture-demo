import React from "react";

export function genTestHook<T>(hook: () => T, callback?: (t: T) => any, subrender?: (t: T) => React.JSX.Element) {
  const result = { current: null as T | null };
  const Hook = () => {
    result.current = hook();
    callback?.(result.current)
    return <>{
      subrender ? subrender(result.current) : null
    }</>;
  }
  return {
    Hook,
    result,
    node: <Hook />
  };
}
