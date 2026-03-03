import { renderHook, act } from '@testing-library/react';
import { useCounterFeature } from '../model/index.feature';

describe('Counter Feature: useCounterFeature', () => {
  it('should start with count 0', () => {
    const { result } = renderHook(() => useCounterFeature());
    expect(result.current.count).toBe(0);
  });

  it('should increment count when increment is called', () => {
    const { result } = renderHook(() => useCounterFeature());
    
    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });

  it('should decrement count when decrement is called', () => {
    const { result } = renderHook(() => useCounterFeature());
    
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.decrement();
    });

    expect(result.current.count).toBe(1);
  });

  it('should reset count to 0 when reset is called', () => {
    const { result } = renderHook(() => useCounterFeature());
    
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
      result.current.reset();
    });

    expect(result.current.count).toBe(0);
  });

  it('should handle multiple operations correctly', () => {
    const { result } = renderHook(() => useCounterFeature());
    
    act(() => {
      result.current.increment(); // 1
      result.current.increment(); // 2
      result.current.increment(); // 3
      result.current.decrement(); // 2
      result.current.increment(); // 3
    });

    expect(result.current.count).toBe(3);
  });
});
