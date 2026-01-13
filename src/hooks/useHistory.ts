import { useState, useCallback } from "react";
import type { HistoryEntry, HistoryItem } from "../types/history";
import { STORAGE_KEY } from "../constants/constants";
import { getErrorMessage } from "../lib/utils";

export function appendHistory(
  prev: HistoryItem[],
  entry: HistoryEntry
): HistoryItem[] {
  return [
    { ...entry, timestamp: Date.now() },
    ...prev,
  ];
}

export function loadHistory(): HistoryItem[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];

  try {
    return JSON.parse(saved);
  } catch (err) {
    console.error(getErrorMessage(err));
    return [];
  }
}

export const useHistory = () => {
  const [history, setHistory] = useState<HistoryItem[]>(loadHistory);

  const addToHistory = useCallback((entry: HistoryEntry) => {
    setHistory((prev) => {
      const updated = appendHistory(prev, entry);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { history, addToHistory };
};

