import { useEffect, useState } from 'react';
import { useStore } from '../store';
import LockIcon from './LockIcon';

const PARTICLES = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  x: 15 + Math.random() * 70,
  delay: Math.random() * 0.6,
}));

export default function UnlockCelebration() {
  const { state, dispatch } = useStore();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (state.unlockCelebration) {
      setVisible(true);
    }
  }, [state.unlockCelebration]);

  if (!visible) return null;

  function dismiss() {
    setVisible(false);
    dispatch({ type: 'DISMISS_CELEBRATION' });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-cream celebrate-enter"
      onClick={dismiss}
    >
      {/* Subtle floating dots */}
      {PARTICLES.map(p => (
        <div
          key={p.id}
          className="absolute float-particle"
          style={{
            left: `${p.x}%`,
            bottom: '30%',
            animationDelay: `${p.delay}s`,
          }}
        >
          <div className="w-3 h-3 rounded-full bg-black/10" />
        </div>
      ))}

      <div className="text-center relative z-10 px-8">
        {/* Brand logo small */}
        <div className="flex items-center justify-center gap-1.5 mb-10">
          <LockIcon size={14} unlocked className="text-black/30" />
          <span className="text-sm font-semibold text-black/30 tracking-tight">Unlock</span>
        </div>

        {/* Lock icon */}
        <div className="flex justify-center mb-6">
          <LockIcon size={56} unlocked className="text-black" />
        </div>

        <h1 className="text-5xl font-black text-black mb-4 tracking-tight">UNLOCKED</h1>
        <p className="text-lg font-semibold text-black/60 mb-2">
          10,000 steps reached
        </p>
        <p className="text-base text-black/40 mb-14">
          All apps are free for the rest of today.
        </p>
        <div className="bg-black text-white rounded-2xl py-4 px-12 font-bold text-base inline-block">
          Tap to continue
        </div>
      </div>
    </div>
  );
}
