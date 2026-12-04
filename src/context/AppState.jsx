import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import defaultCsv from '../data/schedule.csv?raw';
import { parseSchedule } from '../lib/schedule';
import { dayKey, daysBetween, rotationWeek, weekStart } from '../lib/dates';
import { useLocalStorage } from '../lib/useLocalStorage';
import { useNow } from '../lib/useNow';

const AppState = createContext(null);
const KEEP_DAYS = 21; // how long old check-offs are kept before being pruned

export function AppStateProvider({ children }) {
  const now = useNow();
  const [importedCsv, setImportedCsv] = useLocalStorage('homeEdit.scheduleCsv', null);
  const [importMeta, setImportMeta] = useLocalStorage('homeEdit.scheduleMeta', null);
  const [checks, setChecks] = useLocalStorage('homeEdit.checks', {});
  const [weekOffset, setWeekOffset] = useLocalStorage('homeEdit.weekOffset', 0);

  const schedule = useMemo(() => parseSchedule(importedCsv ?? defaultCsv).schedule, [importedCsv]);

  const today = dayKey(now);
  const periods = useMemo(() => ({ day: today, week: 'week-of-' + dayKey(weekStart(now)) }), [today]); // eslint-disable-line react-hooks/exhaustive-deps
  const week = rotationWeek(now, weekOffset);

  // Drop check-offs from old days/weeks so storage stays small.
  useEffect(() => {
    setChecks((prev) => {
      const next = Object.fromEntries(
        Object.entries(prev).filter(([k]) => daysBetween(k.replace('week-of-', ''), today) <= KEEP_DAYS)
      );
      return Object.keys(next).length === Object.keys(prev).length ? prev : next;
    });
  }, [today, setChecks]);

  const isChecked = useCallback((scope, id) => Boolean(checks[periods[scope]]?.[id]), [checks, periods]);

  const toggle = useCallback(
    (scope, id) => {
      const period = periods[scope];
      setChecks((prev) => {
        const bucket = { ...(prev[period] || {}) };
        if (bucket[id]) delete bucket[id];
        else bucket[id] = Date.now();
        return { ...prev, [period]: bucket };
      });
    },
    [periods, setChecks]
  );

  const importSchedule = useCallback(
    (csvText, fileName) => {
      setImportedCsv(csvText);
      setImportMeta(csvText ? { fileName, at: Date.now() } : null);
    },
    [setImportedCsv, setImportMeta]
  );

  const value = {
    now,
    week,
    weekOffset,
    setWeekOffset,
    schedule,
    importMeta,
    isCustomSchedule: importedCsv != null,
    importSchedule,
    isChecked,
    toggle,
  };

  return <AppState.Provider value={value}>{children}</AppState.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppState);
  if (!ctx) throw new Error('useAppState must be used inside <AppStateProvider>');
  return ctx;
}
