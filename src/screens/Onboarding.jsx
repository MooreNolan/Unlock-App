import { useState } from 'react';
import { useStore } from '../store';
import { Footprints, Clock, Unlock } from 'lucide-react';
import LockIcon from '../components/LockIcon';

const slides = [
  {
    icon: Footprints,
    title: "Unlock your\nscroll time",
    desc: "Walk → Earn → Unlock",
  },
  {
    icon: Clock,
    title: "Start each day\nwith 15 free minutes",
    desc: "Use them wisely — or walk to earn more.",
  },
  {
    icon: Unlock,
    title: "Hit 10k steps,\nunlock everything",
    desc: "Reach your goal and all your apps are free for the rest of the day.",
  },
];

export default function Onboarding() {
  const { dispatch } = useStore();
  const [page, setPage] = useState(0);

  const slide = slides[page];
  const Icon = slide.icon;
  const isLast = page === slides.length - 1;

  return (
    <div className="flex flex-col h-full px-8 pt-20 pb-12">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        {/* Brand mark - subtle on first slide */}
        {page === 0 && (
          <div className="flex items-center gap-1.5 mb-10">
            <LockIcon size={16} unlocked className="text-cream-dark" />
            <span className="text-sm font-semibold text-cream-dark tracking-tight">Unlock</span>
          </div>
        )}

        <div className="w-20 h-20 rounded-full bg-cream/15 flex items-center justify-center mb-8">
          <Icon size={36} className="text-cream-dark" />
        </div>
        <h1 className="text-3xl font-extrabold leading-tight whitespace-pre-line mb-4">
          {slide.title}
        </h1>
        <p className="text-gray-500 text-lg max-w-[280px]">
          {slide.desc}
        </p>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mb-8">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all ${
              i === page ? 'bg-black w-6' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Button */}
      {isLast ? (
        <button
          onClick={() => dispatch({ type: 'COMPLETE_ONBOARDING' })}
          className="w-full py-4 bg-black text-white font-bold text-lg rounded-2xl active:scale-[0.98] transition-transform"
        >
          Get Started
        </button>
      ) : (
        <button
          onClick={() => setPage(page + 1)}
          className="w-full py-4 bg-black text-white font-bold text-lg rounded-2xl active:scale-[0.98] transition-transform"
        >
          Next
        </button>
      )}
    </div>
  );
}
