type DepsRecord = Record<string, any>;

export function di<Deps extends DepsRecord, Result>(
  factory: (deps: Deps) => Result
): ((deps: Deps) => Result) & { _isDiFactory: true } {
  const fn = (deps: Deps) => factory(deps);
  (fn as any)._isDiFactory = true;
  return fn as any;
}

export function diSubstitute<T>(
  component: T,
  substitutions: Array<[any, any]>
): T {
  let result = component;
  for (const [original, replacement] of substitutions) {
    if (result === original) {
      result = replacement as T;
    }
  }
  return result;
}

export function condsReplace<T>(original: T, replacement: T): Array<[T, T]> {
  return [[original, replacement]];
}
