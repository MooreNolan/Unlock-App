import { useRef, useEffect } from 'react';
import { useStore } from '../store';
import { ArrowLeft, Flame, Check, Minus } from 'lucide-react';
import BrandHeader from '../components/BrandHeader';

function getDayLabel(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  if (offset === 0) return 'Today';
  if (offset === -1) return 'Yesterday';
  if (offset === 1) return 'Tomorrow';
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function getDayShort(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  if (offset === 0) return 'Today';
  if (offset === -1) return 'Yest';
  if (offset === 1) return 'Tmrw';
  return d.toLocaleDateString('en-US', { weekday: 'short' });
}

function getDayNum(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.getDate();
}

function getDayKey(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export default function PathProgress() {
  const { state, dispatch } = useStore();
  const todayRef = useRef(null);
  const scrollRef = useRef(null);

  // Build timeline: 3 past, today, 3 future
  const timeline = [];
  for (let offset = -3; offset <= 3; offset++) {
    const key = getDayKey(offset);
    const isPast = offset < 0;
    const isFuture = offset > 0;
    const isToday = offset === 0;

    let steps = 0;
    let completed = false;

    if (isToday) {
      steps = state.steps;
      completed = state.freeMode || state.steps >= 10000;
    } else if (isPast) {
      const dayData = state.history[key];
      steps = dayData?.steps || 0;
      completed = dayData?.completed || false;
    }

    timeline.push({
      offset,
      key,
      label: getDayLabel(offset),
      shortLabel: getDayShort(offset),
      dayNum: getDayNum(offset),
      steps,
      completed,
      isToday,
      isPast,
      isFuture,
    });
  }

  // Scroll today into center on mount
  useEffect(() => {
    if (todayRef.current && scrollRef.current) {
      todayRef.current.scrollIntoView({ inline: 'center', behavior: 'instant' });
    }
  }, []);

  const stepProgress = Math.min(state.steps / 10000, 1);

  return (
    <div className="flex flex-col h-full pt-12 pb-8 overflow-hidden">
      {/* Brand + Header */}
      <div className="px-6 mb-4">
        <BrandHeader />
      </div>
      <div className="px-6 flex items-center gap-3 mb-6">
        <button
          onClick={() => dispatch({ type: 'NAVIGATE', screen: 'home' })}
          className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-xl font-extrabold">Your Path</h1>
          <p className="text-sm text-gray-400">Keep the streak alive</p>
        </div>
      </div>

      {/* Streak banner */}
      <div className="px-6 mb-8">
        <div className="bg-cream/8 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-cream/15 flex items-center justify-center">
            <Flame size={24} className="text-cream" />
          </div>
          <div>
            <div className="text-xl font-black">{state.streak} day streak</div>
            <p className="text-sm text-gray-500">
              {state.streak >= 3
                ? `Last bonus at ${Math.floor(state.streak / 3) * 3} days`
                : `${3 - (state.streak % 3)} more day${3 - (state.streak % 3) > 1 ? 's' : ''} → +30 min`
              }
            </p>
          </div>
        </div>
      </div>

      {/* === Horizontal Timeline === */}
      <div className="flex-1 flex flex-col justify-center">
        <div
          ref={scrollRef}
          className="overflow-x-auto overflow-y-hidden scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
        >
          <div className="flex items-end gap-0 px-8 pb-4" style={{ minWidth: 'max-content' }}>
            {timeline.map((day) => {
              const isToday = day.isToday;
              const isPast = day.isPast;
              const isFuture = day.isFuture;

              // Node sizing
              const nodeSize = isToday ? 'w-16 h-16' : 'w-11 h-11';
              const colWidth = isToday ? 'w-28' : 'w-20';

              return (
                <div
                  key={day.key}
                  ref={isToday ? todayRef : null}
                  className={`flex flex-col items-center ${colWidth} flex-shrink-0`}
                >
                  {/* Top label area */}
                  <div className={`text-center mb-3 ${isToday ? 'mb-4' : ''}`}>
                    {isToday ? (
                      <>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-cream-dark mb-1">
                          Today
                        </div>
                        <div className="text-xs font-semibold text-gray-500">
                          {state.steps.toLocaleString()} steps
                        </div>
                      </>
                    ) : isPast ? (
                      <>
                        <div className="text-[10px] font-semibold text-gray-400 mb-0.5">
                          {day.shortLabel}
                        </div>
                        <div className="text-[10px] text-gray-300">
                          {day.completed ? '10k' : day.steps > 0 ? `${(day.steps / 1000).toFixed(1)}k` : '—'}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-[10px] font-semibold text-gray-300 mb-0.5">
                          {day.shortLabel}
                        </div>
                        <div className="text-[10px] text-gray-200">
                          —
                        </div>
                      </>
                    )}
                  </div>

                  {/* Node */}
                  <div className="relative">
                    {/* Pulse ring for today */}
                    {isToday && !day.completed && (
                      <div className="absolute inset-0 w-16 h-16 rounded-full bg-cream/20 pulse-ring" />
                    )}

                    <div
                      className={`${nodeSize} rounded-full flex items-center justify-center transition-all ${
                        isToday
                          ? day.completed
                            ? 'bg-cream-dark'
                            : 'bg-cream/15 ring-[3px] ring-cream-dark'
                          : isPast && day.completed
                          ? 'bg-black'
                          : isPast
                          ? 'bg-gray-200'
                          : 'bg-white border-2 border-dashed border-gray-200'
                      }`}
                    >
                      {isToday ? (
                        day.completed ? (
                          <Check size={24} className="text-white" strokeWidth={3} />
                        ) : (
                          <span className="text-base font-black text-cream-dark">
                            {Math.round(stepProgress * 100)}%
                          </span>
                        )
                      ) : isPast && day.completed ? (
                        <Check size={14} className="text-white" strokeWidth={3} />
                      ) : isPast ? (
                        <Minus size={12} className="text-gray-400" />
                      ) : (
                        <span className="text-xs font-bold text-gray-300">{day.dayNum}</span>
                      )}
                    </div>
                  </div>

                  {/* Connecting line segment (except last) */}
                  {day.offset < 3 && (
                    <div className="h-0" />
                  )}

                  {/* Bottom label */}
                  <div className="mt-3 text-center">
                    <div className={`text-lg font-extrabold tabular-nums ${
                      isToday ? 'text-black' : isPast ? 'text-gray-400' : 'text-gray-200'
                    }`}>
                      {day.dayNum}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Connecting line behind nodes */}
        </div>

        {/* Timeline track line */}
        <div className="px-8 -mt-[52px] mb-8 pointer-events-none">
          <div className="h-0.5 bg-gray-100 mx-10 relative">
            {/* Past completion fill */}
            <div
              className="absolute left-0 top-0 h-full bg-gray-300 rounded-full"
              style={{ width: '42%' }}
            />
          </div>
        </div>
      </div>

      {/* Today detail card */}
      <div className="px-6">
        <div className={`rounded-2xl p-5 ${
          state.freeMode || state.steps >= 10000
            ? 'bg-cream/10'
            : 'bg-gray-50'
        }`}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-bold">Today's progress</span>
            <span className="text-sm font-bold text-cream-dark">
              {state.steps >= 10000 ? 'Goal reached!' : `${Math.round(stepProgress * 100)}%`}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
            <div
              className="h-2.5 rounded-full bg-gradient-to-r from-cream-light to-cream transition-all duration-500"
              style={{ width: `${stepProgress * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">
              {state.steps.toLocaleString()} / 10,000 steps
            </span>
            {state.steps >= 10000 && (
              <span className="text-xs font-bold text-cream-dark">Unlocked</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
