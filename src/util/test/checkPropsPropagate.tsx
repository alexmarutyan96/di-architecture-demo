export function last<T extends any[]>(arr: T) {
  return arr[arr.length - 1];
}

export function genTestPropsComponent<T extends object>(
  Component: React.FC<T>
) {
  const propsList = {
    current: [] as T[],
  };
  const last = {
    current: null as T | null,
  };
  return {
    propsList,
    last,
    Component: (props: T) => {
      propsList.current.push(props);
      last.current = props;
      return <Component {...props} />;
    },
  };
}
