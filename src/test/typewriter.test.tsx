import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useTypewriter } from "@/hooks/use-motion";

const roles = ["Medical Officer", "Designer"];

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("Role animation", () => {
  it("keeps a complete single role when paused", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    const { result, rerender } = renderHook(({ paused }) => useTypewriter(roles, { paused }), { initialProps: { paused: false } });
    act(() => vi.advanceTimersByTime(1750));
    expect(result.current).not.toBe("Medical Officer");
    rerender({ paused: true });
    act(() => vi.advanceTimersByTime(10000));
    expect(result.current).toBe("Medical Officer");
  });

  it("does not cycle roles for reduced motion", () => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    const { result } = renderHook(() => useTypewriter(roles));
    act(() => vi.advanceTimersByTime(10000));
    expect(result.current).toBe("Medical Officer");
  });
});