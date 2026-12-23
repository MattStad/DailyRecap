import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getStreak, getTodayString, saveAnswer } from "@/lib/store";

describe("check-in day", () => {
  beforeEach(() => {
    // New Node versions hide jsdom's localStorage behind their own empty one
    const data = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => data.set(key, value),
    });
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("uses the local day just after midnight and just before it", () => {
    vi.setSystemTime(new Date(2026, 6, 15, 0, 30));
    expect(getTodayString()).toBe("2026-07-15");
    vi.setSystemTime(new Date(2026, 6, 15, 23, 30));
    expect(getTodayString()).toBe("2026-07-15");
  });

  it("counts a streak across midnight", () => {
    vi.setSystemTime(new Date(2026, 6, 14, 21, 0));
    saveAnswer(getTodayString(), { questionId: "q", value: true, timestamp: "" });
    vi.setSystemTime(new Date(2026, 6, 15, 0, 30));
    saveAnswer(getTodayString(), { questionId: "q", value: true, timestamp: "" });
    expect(getStreak()).toBe(2);
  });
});
