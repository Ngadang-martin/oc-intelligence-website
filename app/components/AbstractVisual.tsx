type VisualProps = {
  className?: string;
  variant?: "nodes" | "studio" | "datacenter" | "city" | "factory" | "logistics" | "finance" | "healthcare" | "lab" | "circuit";
};

export default function AbstractVisual({ className = "", variant = "nodes" }: VisualProps) {
  return (
    <svg
      role="img"
      aria-hidden
      viewBox="0 0 600 600"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`bg-${variant}`} cx="50%" cy="40%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="60%" stopColor="#eef0fb" />
          <stop offset="100%" stopColor="#dadcf2" />
        </radialGradient>
        <linearGradient id={`silk-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4648d4" />
          <stop offset="100%" stopColor="#8127cf" />
        </linearGradient>
        <radialGradient id={`sphere-${variant}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#c0c1ff" />
          <stop offset="100%" stopColor="#4648d4" />
        </radialGradient>
        <radialGradient id={`sphere2-${variant}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#ddb7ff" />
          <stop offset="100%" stopColor="#8127cf" />
        </radialGradient>
        <filter id={`glow-${variant}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`soft-${variant}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
      </defs>

      <rect width="600" height="600" fill={`url(#bg-${variant})`} />

      {/* Ambient orbs */}
      <circle cx="120" cy="140" r="120" fill="#6366f1" opacity="0.18" filter={`url(#soft-${variant})`} />
      <circle cx="480" cy="460" r="140" fill="#8127cf" opacity="0.16" filter={`url(#soft-${variant})`} />

      {/* Connecting streams */}
      <g stroke={`url(#silk-${variant})`} strokeWidth="1.2" opacity="0.5" filter={`url(#glow-${variant})`} fill="none">
        <path d="M120 360 C 220 240, 320 460, 460 240" />
        <path d="M80 200 C 220 280, 360 160, 520 320" />
        <path d="M180 480 C 280 380, 380 420, 500 180" />
      </g>

      {/* Data nodes */}
      <circle cx="120" cy="360" r="22" fill={`url(#sphere-${variant})`} />
      <circle cx="460" cy="240" r="34" fill={`url(#sphere2-${variant})`} />
      <circle cx="320" cy="350" r="14" fill={`url(#sphere-${variant})`} />
      <circle cx="200" cy="180" r="10" fill={`url(#sphere2-${variant})`} />
      <circle cx="500" cy="420" r="18" fill={`url(#sphere-${variant})`} />
      <circle cx="80" cy="120" r="8" fill={`url(#sphere2-${variant})`} />
      <circle cx="380" cy="120" r="12" fill={`url(#sphere-${variant})`} />
    </svg>
  );
}
