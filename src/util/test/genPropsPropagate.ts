let testI = 0;

export function genPropsPropagate<T>(props: T): T {
  if (Array.isArray(props)) {
    const ar = [...props];
    ar[`__test${testI++}` as unknown as number] = "test-object";
    return ar as any;
  }
  return {
    ...props,
    [`__test${testI++}`]: "test-object",
  };
}
