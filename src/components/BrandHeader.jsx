import LockIcon from './LockIcon';

export default function BrandHeader({ light = false }) {
  return (
    <div className="flex items-center gap-1.5">
      <LockIcon
        size={16}
        unlocked
        className={light ? 'text-white/40' : 'text-gray-300'}
      />
      <span className={`text-sm font-semibold tracking-tight ${
        light ? 'text-white/40' : 'text-gray-300'
      }`}>
        Unlock
      </span>
    </div>
  );
}
