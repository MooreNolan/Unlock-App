import { useState, useRef, useCallback } from 'react';

export default function HoldButton({ onComplete, disabled }) {
  const [holding, setHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);
  const startRef = useRef(null);

  const HOLD_DURATION = 3000;

  const startHold = useCallback(() => {
    if (disabled) return;
    setHolding(true);
    startRef.current = Date.now();
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const pct = Math.min(elapsed / HOLD_DURATION, 1);
      setProgress(pct);
      if (pct >= 1) {
        clearInterval(intervalRef.current);
        setHolding(false);
        setProgress(0);
        onComplete();
      }
    }, 30);
  }, [disabled, onComplete]);

  const cancelHold = useCallback(() => {
    clearInterval(intervalRef.current);
    setHolding(false);
    setProgress(0);
  }, []);

  return (
    <button
      onMouseDown={startHold}
      onMouseUp={cancelHold}
      onMouseLeave={cancelHold}
      onTouchStart={startHold}
      onTouchEnd={cancelHold}
      onTouchCancel={cancelHold}
      disabled={disabled}
      className={`relative w-full py-3.5 rounded-2xl font-semibold text-sm overflow-hidden transition-all ${
        disabled
          ? 'bg-gray-50 text-gray-300'
          : holding
          ? 'bg-gray-800 text-white'
          : 'bg-gray-50 text-gray-400 active:bg-gray-100'
      }`}
    >
      {/* Fill bar */}
      {holding && (
        <div
          className="absolute inset-0 bg-cream/30"
          style={{ transform: `scaleX(${progress})`, transformOrigin: 'left' }}
        />
      )}
      <span className="relative z-10">
        {holding
          ? `Hold... ${Math.ceil((1 - progress) * 3)}s`
          : disabled
          ? 'Override Used Today'
          : 'Hold to Override (+10 min)'}
      </span>
      {!holding && !disabled && (
        <span className="block text-xs text-gray-400 relative z-10 mt-0.5">
          Break your momentum?
        </span>
      )}
    </button>
  );
}
