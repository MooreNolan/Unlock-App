import { useState } from 'react';
import { useStore } from '../store';
import { Heart } from 'lucide-react';

export default function HealthConnect() {
  const { dispatch } = useStore();
  const [connecting, setConnecting] = useState(false);
  const [done, setDone] = useState(false);

  function handleConnect() {
    setConnecting(true);
    setTimeout(() => {
      setDone(true);
      setTimeout(() => {
        dispatch({ type: 'CONNECT_HEALTH' });
      }, 800);
    }, 1500);
  }

  return (
    <div className="flex flex-col h-full px-8 pt-20 pb-12">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className={`w-24 h-24 rounded-3xl flex items-center justify-center mb-8 transition-colors duration-500 ${
          done ? 'bg-green-100' : 'bg-red-50'
        }`}>
          <Heart
            size={44}
            className={`transition-colors duration-500 ${done ? 'text-green-500' : 'text-red-400'}`}
            fill={done ? '#22c55e' : 'none'}
          />
        </div>

        <h1 className="text-2xl font-extrabold mb-3">
          {done ? 'Connected!' : 'Connect Apple Health'}
        </h1>
        <p className="text-gray-500 text-base max-w-[280px]">
          {done
            ? "We'll track your steps automatically."
            : "We need access to your step data to track your daily progress."}
        </p>
      </div>

      <button
        onClick={handleConnect}
        disabled={connecting}
        className={`w-full py-4 font-bold text-lg rounded-2xl transition-all active:scale-[0.98] ${
          done
            ? 'bg-green-500 text-white'
            : connecting
            ? 'bg-gray-200 text-gray-400'
            : 'bg-black text-white'
        }`}
      >
        {done ? '✓ Connected' : connecting ? 'Connecting...' : 'Connect Apple Health'}
      </button>
    </div>
  );
}
