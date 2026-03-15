'use client';
import { useState, useEffect, useCallback } from 'react';
import {
  AppState, DEFAULT_STATE, Habit, Goal,
  calcStreak, isFormed, todayKey,
  STREAK_MILESTONES, ACHIEVEMENTS, getLevel, COLORS,
} from './data';

const STORAGE_KEY = 'hfv4';

function loadState(): AppState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveState(s: AppState) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

export function useStore() {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [toast, setToast] = useState<string | null>(null);
  const [confetti, setConfetti] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setState(loadState());
    setMounted(true);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }, []);

  const fireConfetti = useCallback(() => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 100);
  }, []);

  const update = useCallback((updater: (s: AppState) => AppState) => {
    setState(prev => {
      const next = updater(prev);
      saveState(next);
      return next;
    });
  }, []);

  // ── XP ────────────────────────────────────────────────────────
  const addXP = useCallback((n: number, s: AppState): AppState => {
    const prevLv = getLevel(s.xp || 0);
    const next = { ...s, xp: (s.xp || 0) + n };
    const nextLv = getLevel(next.xp);
    if (nextLv.l > prevLv.l) {
      setTimeout(() => {
        fireConfetti();
        showToast(`🎉 LEVEL UP! You're now ${nextLv.n}!`);
      }, 200);
    }
    return next;
  }, [fireConfetti, showToast]);

  // ── STREAK MILESTONES ─────────────────────────────────────────
  const checkStreakMilestones = useCallback((h: Habit, s: AppState): AppState => {
    const key = `${h.id}_${h.streak}`;
    if (s.milestonesFired?.[key]) return s;
    const m = STREAK_MILESTONES.find(m => m.days === (h.streak || 0));
    if (!m) return s;
    const next = addXP(m.xp, {
      ...s,
      milestonesFired: { ...s.milestonesFired, [key]: true },
    });
    setTimeout(() => { fireConfetti(); showToast(m.msg); }, 300);
    return next;
  }, [addXP, fireConfetti, showToast]);

  // ── ACHIEVEMENTS ──────────────────────────────────────────────
  const checkAchievements = useCallback((s: AppState): AppState => {
    let cur = s;
    for (const a of ACHIEVEMENTS) {
      if (!cur[`ach_${a.id}` as keyof AppState] && a.check(cur)) {
        cur = { ...cur, [`ach_${a.id}`]: Date.now() } as AppState;
        const name = a.name;
        setTimeout(() => { fireConfetti(); showToast(`🏆 Badge: ${name}!`); }, 300);
      }
    }
    return cur;
  }, [fireConfetti, showToast]);

  // ── HABITS ───────────────────────────────────────────────────
  const addHabit = useCallback((name: string, emoji: string, color: string, freq: string) => {
    update(s => {
      const habit: Habit = {
        id: Date.now() + Math.floor(Math.random() * 100),
        name, emoji, color, freq,
        created: todayKey(), streak: 0, bestStreak: 0,
      };
      let next = { ...s, habits: [...s.habits, habit] };
      next = addXP(10, next);
      showToast('✨ Habit created! +10 XP');
      return checkAchievements(next);
    });
  }, [update, addXP, checkAchievements, showToast]);

  const toggleHabit = useCallback((id: number) => {
    update(s => {
      const k = todayKey();
      const dayLogs = { ...(s.logs[k] || {}) };
      const was = !!dayLogs[id];
      dayLogs[id] = !was;
      let habits = s.habits.map(h => {
        if (h.id !== id) return h;
        const streak = calcStreak(id, { ...s.logs, [k]: dayLogs });
        return { ...h, streak, bestStreak: Math.max(h.bestStreak || 0, streak) };
      });
      let next: AppState = { ...s, logs: { ...s.logs, [k]: dayLogs }, habits };

      if (!was) {
        next = addXP(5, next);
        const h = next.habits.find(h => h.id === id);
        if (h) next = checkStreakMilestones(h, next);
        // perfect day bonus
        if (next.habits.length > 0 && next.habits.every(h => next.logs[k]?.[h.id])) {
          next = addXP(20, next);
          setTimeout(() => { fireConfetti(); showToast('🎉 Perfect day! +20 XP'); }, 200);
        }
      }
      return checkAchievements(next);
    });
  }, [update, addXP, checkStreakMilestones, checkAchievements, fireConfetti, showToast]);

  const deleteHabit = useCallback((id: number) => {
    update(s => ({ ...s, habits: s.habits.filter(h => h.id !== id) }));
  }, [update]);

  // ── STEPS ────────────────────────────────────────────────────
  const setSteps = useCallback((steps: number) => {
    update(s => {
      const k = todayKey();
      const prev = s.stepsLog[k] || 0;
      const same = prev === steps;
      let next: AppState = { ...s, stepsLog: { ...s.stepsLog, [k]: same ? 0 : steps } };
      if (!same) {
        if (steps >= 10000 && prev < 10000) {
          next = addXP(15, next);
          setTimeout(() => { fireConfetti(); showToast('🏅 10,000 steps! +15 XP'); }, 100);
        } else {
          showToast('👟 Steps logged!');
        }
      }
      return checkAchievements(next);
    });
  }, [update, addXP, checkAchievements, fireConfetti, showToast]);

  // ── SLEEP ────────────────────────────────────────────────────
  const setSleep = useCallback((score: number, label: string) => {
    update(s => {
      const k = todayKey();
      const prev = s.sleepLog[k];
      const same = prev?.score === score;
      let sleepLog = { ...s.sleepLog };
      if (same) { delete sleepLog[k]; }
      else { sleepLog[k] = { score, label }; }
      let next: AppState = { ...s, sleepLog };
      if (!same) {
        if (score >= 85) next = addXP(10, next);
        showToast('😴 Sleep logged!');
      }
      return checkAchievements(next);
    });
  }, [update, addXP, checkAchievements, showToast]);

  // ── GOALS ────────────────────────────────────────────────────
  const addGoal = useCallback((
    name: string, desc: string, date: string,
    templateId: string | null,
    selectedHabits: Array<{ emoji:string; name:string; color:string }>,
  ) => {
    update(s => {
      const habitIds: number[] = [];
      let habits = [...s.habits];
      for (const h of selectedHabits) {
        if (habits.find(x => x.name === h.name)) continue;
        const id = Date.now() + Math.floor(Math.random() * 1000);
        habits.push({ id, name:h.name, emoji:h.emoji, color:h.color,
          freq:'daily', created:todayKey(), streak:0, bestStreak:0 });
        habitIds.push(id);
      }
      const goal: Goal = { id:Date.now(), name, desc, date,
        templateId, created:todayKey(), habitIds };
      let next = addXP(20, { ...s, habits, goals:[...s.goals, goal] });
      const count = habitIds.length;
      showToast(count > 0 ? `🎯 Goal set + ${count} habit${count>1?'s':''} added! +20 XP` : '🎯 Goal set! +20 XP');
      return next;
    });
  }, [update, addXP, showToast]);

  const deleteGoal = useCallback((id: number) => {
    update(s => ({ ...s, goals: s.goals.filter(g => g.id !== id) }));
  }, [update]);

  return {
    state, mounted,
    toast, confetti,
    addHabit, toggleHabit, deleteHabit,
    setSteps, setSleep,
    addGoal, deleteGoal,
  };
}
