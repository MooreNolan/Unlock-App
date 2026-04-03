// Accurate social media logo SVGs at consistent size
// Each logo renders at the native brand proportions within a 28x28 viewbox

export function TikTokLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M19.3 4.5C18.4 3.4 17.9 2 17.9 0.5H13.7V18.8C13.7 20.8 12.1 22.4 10.1 22.4C8.1 22.4 6.5 20.8 6.5 18.8C6.5 16.8 8.1 15.2 10.1 15.2C10.5 15.2 10.9 15.3 11.3 15.4V11.1C10.9 11 10.5 11 10.1 11C5.8 11 2.3 14.5 2.3 18.8C2.3 23.1 5.8 26.6 10.1 26.6C14.4 26.6 17.9 23.1 17.9 18.8V9.3C19.5 10.5 21.5 11.2 23.6 11.2V7C23.6 7 21.1 7.1 19.3 4.5Z" fill="black"/>
    </svg>
  );
}

export function InstagramLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <defs>
        <linearGradient id="ig-grad" x1="2" y1="26" x2="26" y2="2" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFC107"/>
          <stop offset="0.3" stopColor="#F44336"/>
          <stop offset="0.6" stopColor="#E040FB"/>
          <stop offset="1" stopColor="#536DFE"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="24" height="24" rx="7" stroke="url(#ig-grad)" strokeWidth="2.5" fill="none"/>
      <circle cx="14" cy="14" r="5.5" stroke="url(#ig-grad)" strokeWidth="2.5" fill="none"/>
      <circle cx="21" cy="7" r="1.8" fill="url(#ig-grad)"/>
    </svg>
  );
}

export function XLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M22.2 3H25.8L17.6 12.4L27 25H19.8L13.8 17.1L6.9 25H3.3L12.1 14.9L3 3H10.4L15.8 10.2L22.2 3ZM20.9 22.8H23L9.2 5.2H7L20.9 22.8Z" fill="black"/>
    </svg>
  );
}

export function YouTubeLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M26.6 8.2C26.3 7.1 25.5 6.2 24.4 5.9C22.4 5.3 14 5.3 14 5.3C14 5.3 5.6 5.3 3.6 5.9C2.5 6.2 1.7 7.1 1.4 8.2C0.8 10.2 0.8 14.3 0.8 14.3C0.8 14.3 0.8 18.4 1.4 20.4C1.7 21.5 2.5 22.3 3.6 22.6C5.6 23.2 14 23.2 14 23.2C14 23.2 22.4 23.2 24.4 22.6C25.5 22.3 26.3 21.5 26.6 20.4C27.2 18.4 27.2 14.3 27.2 14.3C27.2 14.3 27.2 10.2 26.6 8.2Z" fill="#FF0000"/>
      <path d="M11.2 18.3L18.4 14.3L11.2 10.3V18.3Z" fill="white"/>
    </svg>
  );
}

export function RedditLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="13" fill="#FF4500"/>
      <ellipse cx="14" cy="16" rx="8" ry="5.5" fill="white"/>
      <circle cx="10.5" cy="15" r="1.5" fill="#FF4500"/>
      <circle cx="17.5" cy="15" r="1.5" fill="#FF4500"/>
      <path d="M10.5 19.5C11.5 20.8 12.7 21.2 14 21.2C15.3 21.2 16.5 20.8 17.5 19.5" stroke="#FF4500" strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      <circle cx="21" cy="8" r="2" fill="white"/>
      <path d="M18 6L21 5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <ellipse cx="22.5" cy="11.5" rx="2.5" ry="2.5" fill="white"/>
      <ellipse cx="5.5" cy="11.5" rx="2.5" ry="2.5" fill="white"/>
    </svg>
  );
}

export function SnapchatLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <path d="M14 3C10.5 3 8.5 5.2 8.5 8.5V11C7.5 10.8 6.5 11.3 6.5 12C6.5 12.7 7.2 13.2 8 13.2C7 15.5 5.5 16.5 4 17C3.5 17.2 3.5 17.8 4 18C5 18.3 5.8 18.2 6.5 18.5C6.8 18.6 6.8 19 6.5 19.3C6 19.8 5 20 4.5 20.5C4.2 20.8 4.3 21.2 4.8 21.3C6.5 21.8 8 22.5 10 23C11 23.2 12.5 25 14 25C15.5 25 17 23.2 18 23C20 22.5 21.5 21.8 23.2 21.3C23.7 21.2 23.8 20.8 23.5 20.5C23 20 22 19.8 21.5 19.3C21.2 19 21.2 18.6 21.5 18.5C22.2 18.2 23 18.3 24 18C24.5 17.8 24.5 17.2 24 17C22.5 16.5 21 15.5 20 13.2C20.8 13.2 21.5 12.7 21.5 12C21.5 11.3 20.5 10.8 19.5 11V8.5C19.5 5.2 17.5 3 14 3Z" fill="#FFFC00" stroke="black" strokeWidth="0.5"/>
    </svg>
  );
}

// Shared app data with logo components
export const APP_DATA = {
  tiktok: { name: 'TikTok', Logo: TikTokLogo },
  instagram: { name: 'Instagram', Logo: InstagramLogo },
  x: { name: 'X', Logo: XLogo },
  youtube: { name: 'YouTube', Logo: YouTubeLogo },
  reddit: { name: 'Reddit', Logo: RedditLogo },
  snapchat: { name: 'Snapchat', Logo: SnapchatLogo },
};

// Shared app card component for consistency across screens
export function AppCard({ appId, selected, onTap, disabled, size = 'normal' }) {
  const app = APP_DATA[appId];
  if (!app) return null;
  const { name, Logo } = app;

  const isSmall = size === 'small';

  return (
    <button
      onClick={onTap}
      disabled={disabled}
      className={`
        flex flex-col items-center justify-center gap-1.5 transition-all active:scale-[0.96]
        ${isSmall ? 'w-[76px] py-3' : 'p-4'}
        rounded-2xl border
        ${disabled ? 'opacity-40 border-gray-100 bg-gray-50' :
          selected ? 'border-cream-light bg-cream/5' :
          'border-gray-200 bg-white'}
      `}
    >
      <div className={`flex items-center justify-center ${isSmall ? 'w-10 h-10' : 'w-11 h-11'}`}>
        <Logo size={isSmall ? 24 : 26} />
      </div>
      <span className={`font-semibold leading-tight ${
        isSmall ? 'text-[11px]' : 'text-xs'
      } ${disabled ? 'text-gray-300' : selected ? 'text-cream-dark' : 'text-gray-500'}`}>
        {name}
      </span>
      {/* Selected indicator */}
      {selected && (
        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-cream flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5.5L4 7.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}
    </button>
  );
}
