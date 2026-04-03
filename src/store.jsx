import { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';

const STEPS_PER_MINUTE_BLOCK = 1000;
const MINUTES_PER_BLOCK = 5;
const FREE_MINUTES = 15;
const FULL_UNLOCK_STEPS = 10000;
const OVERRIDE_MINUTES = 10;
const STREAK_BONUS_DAYS = 3;
const STREAK_BONUS_MINUTES = 30;

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadState() {
  try {
    const raw = localStorage.getItem('10k-steps-state');
    if (!raw) return null;
    const state = JSON.parse(raw);
    // Reset if it's a new day
    if (state.dayKey !== getTodayKey()) {
      return resetDay(state);
    }
    return state;
  } catch {
    return null;
  }
}

function resetDay(prevState) {
  const today = getTodayKey();
  const history = prevState?.history || {};
  // Check if previous day was completed (10k steps)
  const prevDayKey = prevState?.dayKey;
  if (prevDayKey && prevState?.steps >= FULL_UNLOCK_STEPS) {
    history[prevDayKey] = { steps: prevState.steps, completed: true };
  } else if (prevDayKey) {
    history[prevDayKey] = { steps: prevState?.steps || 0, completed: false };
  }

  // Calculate streak from history
  const streak = calculateStreak(history, today);

  // Check if streak bonus should be awarded
  const bonusMinutes = streak > 0 && streak % STREAK_BONUS_DAYS === 0 ? STREAK_BONUS_MINUTES : 0;

  return {
    screen: prevState?.onboarded ? 'home' : 'onboarding',
    onboarded: prevState?.onboarded || false,
    healthConnected: prevState?.healthConnected || false,
    gatedApps: prevState?.gatedApps || [],
    dayKey: today,
    steps: 0,
    scrollMinutes: FREE_MINUTES + bonusMinutes,
    bonusAwarded: bonusMinutes > 0,
    freeMode: false,
    overrideUsedToday: false,
    activeSession: null, // { app, startedAt }
    streak,
    history,
    unlockCelebration: false,
  };
}

function calculateStreak(history, today) {
  let streak = 0;
  const d = new Date(today);
  d.setDate(d.getDate() - 1); // start from yesterday
  while (true) {
    const key = d.toISOString().slice(0, 10);
    if (history[key]?.completed) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function calcEarnedMinutes(steps) {
  return Math.floor(steps / STEPS_PER_MINUTE_BLOCK) * MINUTES_PER_BLOCK;
}

function initialState() {
  return loadState() || resetDay(null);
}

function reducer(state, action) {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, screen: action.screen };

    case 'COMPLETE_ONBOARDING':
      return { ...state, onboarded: true, screen: 'health' };

    case 'CONNECT_HEALTH':
      return { ...state, healthConnected: true, screen: 'apps' };

    case 'SET_GATED_APPS':
      return { ...state, gatedApps: action.apps, screen: 'home' };

    case 'ADD_STEPS': {
      const newSteps = Math.min(state.steps + action.amount, 12000);
      const prevEarned = calcEarnedMinutes(state.steps);
      const newEarned = calcEarnedMinutes(newSteps);
      const extraMinutes = newEarned - prevEarned;
      const freeMode = newSteps >= FULL_UNLOCK_STEPS;
      const wasLocked = !state.freeMode;
      const justUnlocked = freeMode && wasLocked;

      // Check if hitting 10k triggers a new streak milestone
      let newStreak = state.streak;
      let bonusMinutes = 0;
      if (justUnlocked) {
        // This day will count as completed, so streak becomes current + 1
        newStreak = state.streak + 1;
        if (newStreak % STREAK_BONUS_DAYS === 0 && !state.bonusAwarded) {
          bonusMinutes = STREAK_BONUS_MINUTES;
        }
      }

      return {
        ...state,
        steps: newSteps,
        scrollMinutes: state.freeMode ? state.scrollMinutes : state.scrollMinutes + extraMinutes + bonusMinutes,
        freeMode,
        streak: justUnlocked ? newStreak : state.streak,
        unlockCelebration: justUnlocked,
        bonusAwarded: bonusMinutes > 0 ? true : state.bonusAwarded,
      };
    }

    case 'TICK_MINUTE':
      if (state.freeMode || !state.activeSession) return state;
      if (state.scrollMinutes <= 0) {
        return { ...state, activeSession: null, scrollMinutes: 0 };
      }
      return { ...state, scrollMinutes: Math.max(0, state.scrollMinutes - 1) };

    case 'START_SESSION':
      if (state.freeMode) return state; // no need to track in free mode
      if (state.scrollMinutes <= 0) return state;
      return { ...state, activeSession: { app: action.app, startedAt: Date.now() } };

    case 'END_SESSION':
      return { ...state, activeSession: null };

    case 'USE_OVERRIDE':
      return {
        ...state,
        scrollMinutes: state.scrollMinutes + OVERRIDE_MINUTES,
        overrideUsedToday: true,
      };

    case 'DISMISS_CELEBRATION':
      return { ...state, unlockCelebration: false };

    case 'RESET_DAY':
      return resetDay(state);

    default:
      return state;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, initialState);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('10k-steps-state', JSON.stringify(state));
  }, [state]);

  // Timer ticking is owned by the ActiveSession component
  // so it can show a real-time seconds countdown.

  // Auto-end session if minutes hit 0
  useEffect(() => {
    if (state.activeSession && state.scrollMinutes <= 0 && !state.freeMode) {
      dispatch({ type: 'END_SESSION' });
    }
  }, [state.scrollMinutes, state.activeSession, state.freeMode]);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
