import { renderHook, act, waitFor } from "@testing-library/react";
import { useUserProfileFeature } from "../model/index.feature";

describe("UserProfile Feature: useUserProfileFeature", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("should start with loading state true", () => {
    const { result } = renderHook(() => useUserProfileFeature());
    expect(result.current.isLoading).toBe(true);
  });

  it("should have empty user data initially", () => {
    const { result } = renderHook(() => useUserProfileFeature());
    expect(result.current.user).toEqual({
      name: "",
      email: "",
      role: "",
    });
  });

  it("should load user data after timeout", async () => {
    const { result } = renderHook(() => useUserProfileFeature());

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.user).toEqual({
      name: "John Doe",
      email: "john.doe@example.com",
      role: "Developer",
    });
  });

  it("should set isLoading to false after data loads", async () => {
    const { result } = renderHook(() => useUserProfileFeature());

    expect(result.current.isLoading).toBe(true);

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });
});
