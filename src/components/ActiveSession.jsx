import { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';
import { X } from 'lucide-react';
import BrandHeader from './BrandHeader';
import LockIcon from './LockIcon';
import { APP_DATA } from './AppLogos';

// Demo speed: each visual "second" ticks every 150ms
// So 60 visual seconds = ~9 real seconds per scroll minute
const TICK_MS = 150;

export default function ActiveSession() {
  const { state, dispatch } = useStore();
  const [visualSeconds, setVisualSeconds] = useState(59);
  const intervalRef = useRef(null);

  const needsTickRef = useRef(false);

  useEffect(() => {
    if (!state.activeSession || state.freeMode) return;

    intervalRef.current = setInterval(() => {
      setVisualSeconds(prev => {
        if (prev <= 0) {
          needsTickRef.current = true;
          return 59;
        }
        return prev - 1;
      });
    }, TICK_MS);

    return () => clearInterval(intervalRef.current);
  }, [state.activeSession, state.freeMode]);

  // Dispatch minute tick outside of setState to avoid render-during-render
  useEffect(() => {
    if (needsTickRef.current) {
      needsTickRef.current = false;
      dispatch({ type: 'TICK_MINUTE' });
    }
  });

  if (!state.activeSession) return null;

  const app = APP_DATA[state.activeSession.app] || { name: state.activeSession.app, Logo: () => null };
  const isLow = state.scrollMinutes <= 5 && !state.freeMode;
  const isCritical = state.scrollMinutes <= 2 && !state.freeMode;

  // Display minutes: current minute being consumed shows as (scrollMinutes - 1)
  // But if scrollMinutes is the total remaining, we show scrollMinutes as the minutes portion
  // and visualSeconds as the seconds counting down within that minute
  const displayMin = Math.max(0, state.scrollMinutes - 1);
  const displaySec = visualSeconds;

  return (
    <div className="fixed inset-0 z-40 bg-white flex flex-col">
      <div className="app-shell flex flex-col h-full">
        {/* Brand + Header */}
        <div className="px-4 pt-12 pb-2">
          <BrandHeader />
        </div>
        <div className="flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center">
              <app.Logo size={28} />
            </div>
            <div>
              <span className="font-bold text-lg">{app.name}</span>
              {!state.freeMode && (
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-cream-dark animate-pulse" />
                  <span className="text-xs text-gray-400 font-medium">Session active</span>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={() => dispatch({ type: 'END_SESSION' })}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <X size={20} />
          </button>
        </div>

        {/* Timer */}
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          {state.freeMode ? (
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <LockIcon size={48} unlocked className="text-cream-dark" />
              </div>
              <p className="text-2xl font-bold text-cream-dark">Free Mode Active</p>
              <p className="text-gray-400 mt-2">Unlimited browsing today</p>
            </div>
          ) : (
            <div className="text-center w-full">
              {/* Countdown ring area */}
              <div className={`inline-flex flex-col items-center justify-center rounded-full w-56 h-56 mb-6 transition-all duration-500 ${
                isCritical
                  ? 'bg-red-50 ring-4 ring-red-200'
                  : isLow
                  ? 'bg-orange-50 ring-4 ring-cream-light glow-active'
                  : 'bg-gray-50 ring-4 ring-gray-100 glow-active'
              }`}>
                <div className={`text-5xl font-black tabular-nums tracking-tight transition-colors duration-500 ${
                  isCritical ? 'text-red-500' : isLow ? 'text-cream-dark' : 'text-black'
                }`}>
                  {displayMin}:{displaySec.toString().padStart(2, '0')}
                </div>
                <div className={`text-sm font-semibold mt-1 transition-colors duration-500 ${
                  isCritical ? 'text-red-400' : 'text-gray-400'
                }`}>
                  remaining
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-gray-100 rounded-full h-2 mb-3">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCritical ? 'bg-red-400' : isLow ? 'bg-cream' : 'bg-cream-light'
                  }`}
                  style={{ width: `${Math.min(100, (state.scrollMinutes / 60) * 100)}%` }}
                />
              </div>

              {/* Status text */}
              {isCritical ? (
                <p className="text-red-500 text-sm font-semibold">Almost out — close the app or keep walking</p>
              ) : isLow ? (
                <p className="text-cream-dark text-sm font-medium">Running low — walk to earn more</p>
              ) : (
                <p className="text-gray-400 text-sm">Time counting down</p>
              )}
            </div>
          )}
        </div>

        {/* Simulated content placeholder */}
        <div className="px-6 pb-6">
          <div className="bg-gray-50 rounded-2xl p-8 flex flex-col items-center">
            <div className="opacity-20 mb-2">
              <app.Logo size={32} />
            </div>
            <p className="text-gray-300 text-sm font-medium">
              Simulated {app.name} feed
            </p>
          </div>
        </div>

        {/* Close button */}
        <div className="px-6 pb-12">
          <button
            onClick={() => dispatch({ type: 'END_SESSION' })}
            className="w-full py-4 bg-black text-white font-bold rounded-2xl active:scale-[0.98] transition-transform"
          >
            Close {app.name}
          </button>
        </div>
      </div>
    </div>
  );
}
