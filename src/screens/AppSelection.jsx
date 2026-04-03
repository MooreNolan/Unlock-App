import { useState } from 'react';
import { useStore } from '../store';
import { APP_DATA } from '../components/AppLogos';

const APP_IDS = ['tiktok', 'instagram', 'x', 'youtube', 'reddit', 'snapchat'];

export default function AppSelection() {
  const { dispatch } = useStore();
  const [selected, setSelected] = useState(['tiktok', 'instagram', 'x']);

  function toggle(id) {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  }

  return (
    <div className="flex flex-col h-full px-8 pt-16 pb-12">
      <h1 className="text-2xl font-extrabold mb-2">Choose apps to gate</h1>
      <p className="text-gray-500 mb-8">
        These apps will be locked until you earn scroll time.
      </p>

      <div className="flex-1">
        <div className="grid grid-cols-2 gap-3">
          {APP_IDS.map(appId => {
            const app = APP_DATA[appId];
            const isSelected = selected.includes(appId);
            const { Logo } = app;
            return (
              <button
                key={appId}
                onClick={() => toggle(appId)}
                className={`relative flex items-center gap-3 p-4 rounded-2xl border transition-all active:scale-[0.97] ${
                  isSelected
                    ? 'border-cream-light bg-cream/5'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <div className="w-11 h-11 flex items-center justify-center flex-shrink-0">
                  <Logo size={26} />
                </div>
                <span className={`font-semibold text-sm ${isSelected ? 'text-black' : 'text-gray-400'}`}>
                  {app.name}
                </span>
                {isSelected && (
                  <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-cream flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5.5L4 7.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <button
        onClick={() => dispatch({ type: 'SET_GATED_APPS', apps: selected })}
        disabled={selected.length === 0}
        className={`w-full py-4 font-bold text-lg rounded-2xl transition-all active:scale-[0.98] ${
          selected.length > 0
            ? 'bg-black text-white'
            : 'bg-gray-200 text-gray-400'
        }`}
      >
        Start earning
      </button>
    </div>
  );
}
