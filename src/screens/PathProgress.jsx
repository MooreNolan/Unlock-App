import { useStore } from '../store';
import { ArrowLeft, Flame, Star, Trophy } from 'lucide-react';
import LockIcon from '../components/LockIcon';
import BrandHeader from '../components/BrandHeader';

function getDayLabel(offset) {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  if (offset === 0) return 'Today';
  if (offset === 1) return 'Yesterday';
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

function getDayKey(offset) {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return d.toISOString().slice(0, 10);
}

export default function PathProgress() {
  const { state, dispatch } = useStore();

  // Build path nodes: today + last 6 days
  const nodes = [];
  for (let i = 0; i < 7; i++) {
    const key = getDayKey(i);
    const label = getDayLabel(i);
    if (i === 0) {
      nodes.push({
        label,
        steps: state.steps,
        completed: state.freeMode || state.steps >= 10000,
        isToday: true,
        isMilestone: false,
      });
    } else {
      const dayData = state.history[key];
      nodes.push({
        label,
        steps: dayData?.steps || 0,
        completed: dayData?.completed || false,
        isToday: false,
        isMilestone: false,
      });
    }
  }

  // Mark every 3rd consecutive completed day as milestone
  let consecutive = 0;
  for (let i = nodes.length - 1; i >= 0; i--) {
    if (nodes[i].completed) {
      consecutive++;
      if (consecutive % 3 === 0) {
        nodes[i].isMilestone = true;
      }
    } else {
      consecutive = 0;
    }
  }

  return (
    <div className="flex flex-col h-full px-6 pt-14 pb-8 overflow-y-auto">
      {/* Brand + Header */}
      <div className="mb-4">
        <BrandHeader />
      </div>
      <div className="flex items-center gap-3 mb-8">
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
      <div className="bg-cream/8 rounded-2xl p-4 flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-full bg-cream/15 flex items-center justify-center">
          <Flame size={28} className="text-cream" />
        </div>
        <div>
          <div className="text-2xl font-black">{state.streak} day streak</div>
          <p className="text-sm text-gray-500">
            {state.streak >= 3
              ? `Last bonus earned at ${Math.floor(state.streak / 3) * 3} days`
              : `${3 - (state.streak % 3)} more days until +30 min bonus`
            }
          </p>
        </div>
      </div>

      {/* Path */}
      <div className="relative flex-1">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

        {nodes.map((node, i) => (
          <div key={i} className="relative flex items-start gap-4 mb-8 last:mb-0">
            {/* Node circle */}
            <div className="relative z-10 flex-shrink-0">
              {node.isToday && !node.completed && (
                <div className="absolute inset-0 w-12 h-12 rounded-full bg-cream/30 pulse-ring" />
              )}
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  node.completed
                    ? node.isMilestone
                      ? 'bg-cream-dark'
                      : 'bg-black'
                    : node.isToday
                    ? 'bg-cream border-4 border-cream-dark'
                    : 'bg-gray-200'
                }`}
              >
                {node.completed ? (
                  node.isMilestone ? (
                    <Trophy size={20} className="text-white" />
                  ) : (
                    <Star size={18} className="text-white" />
                  )
                ) : node.isToday ? (
                  <span className="text-sm font-black text-cream-dark">
                    {Math.round((node.steps / 10000) * 100)}%
                  </span>
                ) : (
                  <LockIcon size={16} className="text-gray-400" />
                )}
              </div>
            </div>

            {/* Node content */}
            <div className="pt-2">
              <div className="font-bold text-base">{node.label}</div>
              <div className="text-sm text-gray-400">
                {node.completed
                  ? `${node.steps.toLocaleString()} steps — Goal reached!`
                  : node.isToday
                  ? `${node.steps.toLocaleString()} / 10,000 steps`
                  : node.steps > 0
                  ? `${node.steps.toLocaleString()} steps — Missed`
                  : 'No data'
                }
              </div>
              {node.isMilestone && node.completed && (
                <div className="mt-1 text-xs font-bold text-cream-dark">
                  🎉 3-day streak bonus! +30 min
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
