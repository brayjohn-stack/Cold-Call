import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CallRecord, AppSettings, ListeningStats } from '../types';
import { newCall, emptyListening } from '../types';
import * as storage from '../lib/storage';

interface AppStoreValue {
  calls: CallRecord[];
  settings: AppSettings;
  activeCallId: string | null;
  activeCall: CallRecord | null;

  startNewCall: (initial?: Partial<CallRecord>) => CallRecord;
  updateActiveCall: (patch: Partial<CallRecord>) => void;
  updateActiveCallFn: (fn: (c: CallRecord) => CallRecord) => void;
  updateCallById: (id: string, patch: Partial<CallRecord>) => void;
  finishActiveCall: () => void;
  resumeCall: (id: string) => void;
  clearActiveCall: () => void;
  deleteCall: (id: string) => void;
  deleteAllData: () => void;
  saveSettings: (s: AppSettings) => void;
  recordQuestion: () => void;
  recordAnswer: () => void;
  recordPitch: () => void;
}

const AppStoreContext = createContext<AppStoreValue | null>(null);

export const AppStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [calls, setCalls] = useState<CallRecord[]>(() => storage.loadCalls());
  const [settings, setSettings] = useState<AppSettings>(() => storage.loadSettings());
  const [activeCallId, setActiveCallIdState] = useState<string | null>(() => storage.getActiveCallId());

  useEffect(() => {
    storage.saveCalls(calls);
  }, [calls]);

  useEffect(() => {
    storage.saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    storage.setActiveCallId(activeCallId);
  }, [activeCallId]);

  const activeCall = useMemo(
    () => calls.find((c) => c.id === activeCallId) ?? null,
    [calls, activeCallId],
  );

  const startNewCall = useCallback((initial?: Partial<CallRecord>): CallRecord => {
    const call = { ...newCall(), ...initial };
    setCalls((prev) => [call, ...prev]);
    setActiveCallIdState(call.id);
    return call;
  }, []);

  const updateActiveCallFn = useCallback(
    (fn: (c: CallRecord) => CallRecord) => {
      setCalls((prev) =>
        prev.map((c) => (c.id === activeCallId ? { ...fn(c), updatedAt: Date.now() } : c)),
      );
    },
    [activeCallId],
  );

  const updateActiveCall = useCallback(
    (patch: Partial<CallRecord>) => {
      updateActiveCallFn((c) => ({ ...c, ...patch }));
    },
    [updateActiveCallFn],
  );

  const finishActiveCall = useCallback(() => {
    updateActiveCall({ completed: true });
    setActiveCallIdState(null);
  }, [updateActiveCall]);

  const resumeCall = useCallback((id: string) => {
    setActiveCallIdState(id);
  }, []);

  const clearActiveCall = useCallback(() => {
    setActiveCallIdState(null);
  }, []);

  const deleteCall = useCallback(
    (id: string) => {
      setCalls((prev) => prev.filter((c) => c.id !== id));
      if (activeCallId === id) setActiveCallIdState(null);
    },
    [activeCallId],
  );

  const updateCallById = useCallback((id: string, patch: Partial<CallRecord>) => {
    setCalls((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch, updatedAt: Date.now() } : c)));
  }, []);

  const deleteAllData = useCallback(() => {
    setCalls([]);
    setActiveCallIdState(null);
  }, []);

  const saveSettingsFn = useCallback((s: AppSettings) => {
    setSettings(s);
  }, []);

  const bumpListening = useCallback(
    (mut: (l: ListeningStats) => ListeningStats) => {
      updateActiveCallFn((c) => ({ ...c, listening: mut(c.listening ?? emptyListening()) }));
    },
    [updateActiveCallFn],
  );

  const recordQuestion = useCallback(() => {
    bumpListening((l) => ({ ...l, questionsAsked: l.questionsAsked + 1 }));
  }, [bumpListening]);

  const recordAnswer = useCallback(() => {
    bumpListening((l) => ({ ...l, answersRecorded: l.answersRecorded + 1 }));
  }, [bumpListening]);

  const recordPitch = useCallback(() => {
    bumpListening((l) => ({ ...l, pitchStatements: l.pitchStatements + 1 }));
  }, [bumpListening]);

  const value: AppStoreValue = {
    calls,
    settings,
    activeCallId,
    activeCall,
    startNewCall,
    updateActiveCall,
    updateActiveCallFn,
    updateCallById,
    finishActiveCall,
    resumeCall,
    clearActiveCall,
    deleteCall,
    deleteAllData,
    saveSettings: saveSettingsFn,
    recordQuestion,
    recordAnswer,
    recordPitch,
  };

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
};

export function useAppStore(): AppStoreValue {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider');
  return ctx;
}
