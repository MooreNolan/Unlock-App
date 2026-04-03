import { useStore } from '../store';
import { Flame, Plus, ChevronRight } from 'lucide-react';
import HoldButton from '../components/HoldButton';
import BrandHeader from '../components/BrandHeader';
import LockIcon from '../components/LockIcon';
import { APP_DATA } from '../components/AppLogos';

const APP_DETAILS = {
  tiktok: { name: 'TikTok', color: '#000000', icon: '▶' },
  instagram: { name: 'Instagram', color: '#E1306C', icon: '📷' },
  x: { name: 'X', color: '#000000', icon: '𝕏' },
  youtube: { name: 'YouTube', color: '#FF0000', icon: '▶' },
  reddit: { name: 'Reddit', color: '#FF4500', icon: '⬆' },
  snapchat: { name: 'Snapchat', color: '#FFFC00', icon: '👻' },
};

export default function Home() {
  const { state, dispatch } = useStore();
  const stepProgress = Math.min(state.steps / 10000, 1);
  const streakDaysForBonus = state.streak % 3;
  const daysUntilBonus = 3 - streakDaysForBonus;
  const isLow = state.scrollMinutes <= 5 && state.scrollMinutes > 0 && !state.freeMode;
  const isEmpty = state.scrollMinutes === 0 && !state.freeMode;

  return (
    <div className="flex flex-col h-full px-6 pt-12 pb-6 overflow-y-auto">

      {/* Brand header */}
      <div className="flex items-center justify-between mb-5">
        <BrandHeader />
        <button
          onClick={() => dispatch({ type: 'NAVIGATE', screen: 'path' })}
          className="flex items-center gap-1 text-sm font-semibold text-gray-400"
        >
          Progress <ChevronRight size={16} />
        </button>
      </div>

      {/* Streak bar */}
      <div className="flex items-center gap-2 mb-4">
        <Flame size={18} className="text-cream-dark" />
        <span className="font-bold text-base">{state.streak}</span>
        <span className="text-gray-400 text-sm font-medium">day streak</span>
      </div>

      {/* === PRIMARY: Scroll Time Remaining === */}
      <div className={`text-center rounded-3xl py-10 px-8 mb-5 transition-colors duration-500 ${
        state.freeMode
          ? 'bg-cream/20'
          : isEmpty
          ? 'bg-red-50'
          : isLow
          ? 'bg-orange-50'
          : 'bg-gray-50'
      }`}>
        {state.freeMode ? (
          <>
            <div className="flex justify-center mb-3">
              <LockIcon size={40} unlocked className="text-cream-dark" />
            </div>
            <div className="text-3xl font-black text-cream-dark">Free Mode</div>
            <p className="text-sm text-gray-400 mt-2">All apps unlocked for today</p>
          </>
        ) : (
          <>
            <div className={`font-black tabular-nums leading-none transition-colors duration-500 ${
              isEmpty ? 'text-red-500' : isLow ? 'text-cream-dark' : 'text-black'
            }`} style={{ fontSize: '6.5rem' }}>
              {state.scrollMinutes}
            </div>
            <div className={`text-lg font-semibold mt-1 ${
              isEmpty ? 'text-red-400' : isLow ? 'text-cream-dark/70' : 'text-gray-400'
            }`}>
              min remaining
            </div>
            {isLow && (
              <p className="text-sm text-cream-dark font-medium mt-3">Running low — keep walking</p>
            )}
            {isEmpty && (
              <p className="text-sm text-red-500 font-semibold mt-3">No time left. Walk to earn more.</p>
            )}
          </>
        )}
      </div>

      {/* === SECONDARY: Step Progress === */}
      <div className="mb-5">
        <div className="flex items-end justify-between mb-2">
          <div>
            <span className="text-2xl font-extrabold tabular-nums">{state.steps.toLocaleString()}</span>
            <span className="text-gray-400 text-sm font-medium ml-1">/ 10,000 steps</span>
          </div>
          <span className="text-sm font-bold text-cream-dark">
            {Math.round(stepProgress * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-cream-light to-cream transition-all duration-500"
            style={{ width: `${stepProgress * 100}%` }}
          />
        </div>
        {!state.freeMode && state.steps < 10000 && (
          <p className="text-xs text-gray-400 mt-2">
            +{Math.ceil((10000 - state.steps) / 1000) * 5} min to earn
          </p>
        )}
      </div>

      {/* === Gated Apps: Open === */}
      {state.gatedApps.length > 0 && (
        <div className="mb-5">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            {state.freeMode ? 'Your apps — unlocked' : 'Open an app'}
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {state.gatedApps.map(appId => {
              const app = APP_DATA[appId];
              if (!app) return null;
              const canOpen = state.freeMode || state.scrollMinutes > 0;
              const { Logo } = app;
              return (
                <button
                  key={appId}
                  onClick={() => {
                    if (canOpen) dispatch({ type: 'START_SESSION', app: appId });
                  }}
                  disabled={!canOpen}
                  className={`flex flex-col items-center justify-center gap-1.5 w-[76px] py-3 rounded-2xl border transition-all active:scale-[0.96] ${
                    canOpen
                      ? 'border-gray-200 bg-white'
                      : 'border-gray-100 bg-gray-50 opacity-40'
                  }`}
                >
                  <div className="w-10 h-10 flex items-center justify-center">
                    <Logo size={24} />
                  </div>
                  <span className="text-[11px] font-semibold text-gray-500 leading-tight">{app.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* === TERTIARY: Streak Bonus === */}
      <div className="bg-gray-50 rounded-2xl p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold">Streak Bonus</span>
          <span className="text-xs font-semibold text-cream-dark">
            {streakDaysForBonus === 0
              ? 'Hit 10k today to start!'
              : `${daysUntilBonus} more day${daysUntilBonus > 1 ? 's' : ''} → +30 min`
            }
          </span>
        </div>
        <div className="flex gap-2">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className={`flex-1 h-2.5 rounded-full transition-all ${
                i < streakDaysForBonus ? 'bg-cream' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* === Override === */}
      {!state.freeMode && (
        <div className="mb-4">
          <HoldButton
            onComplete={() => dispatch({ type: 'USE_OVERRIDE' })}
            disabled={state.overrideUsedToday}
          />
        </div>
      )}

      {/* === Sim Controls (for prototype testing) === */}
      <div className="border-2 border-dashed border-gray-200 rounded-2xl p-4 mt-auto">
        <p className="text-xs text-gray-400 font-semibold mb-3 text-center uppercase tracking-wider">
          Prototype Controls
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => dispatch({ type: 'ADD_STEPS', amount: 1000 })}
            className="flex-1 py-3 bg-gray-100 rounded-xl text-sm font-bold text-gray-600 active:bg-gray-200 transition-colors"
          >
            <Plus size={14} className="inline mr-1" />
            1k steps
          </button>
          <button
            onClick={() => dispatch({ type: 'ADD_STEPS', amount: 5000 })}
            className="flex-1 py-3 bg-gray-100 rounded-xl text-sm font-bold text-gray-600 active:bg-gray-200 transition-colors"
          >
            <Plus size={14} className="inline mr-1" />
            5k steps
          </button>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            className="py-3 px-4 bg-gray-100 rounded-xl text-sm font-bold text-red-400 active:bg-gray-200 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
