type EchoMapMarkerProps = {
  accent: string
}

export function EchoMapMarker({ accent }: EchoMapMarkerProps) {
  return (
    <svg
      aria-hidden="true"
      className="glow-dot h-11 w-11 drop-shadow-[0_10px_18px_rgba(34,37,46,.18)] transition group-hover:scale-110"
      viewBox="0 0 64 64"
    >
      <ellipse cx="22" cy="15" rx="8" ry="10" fill="#8DB9B0" transform="rotate(-18 22 15)" />
      <ellipse cx="44" cy="13" rx="7" ry="11" fill="#E8B7C8" transform="rotate(16 44 13)" />
      <rect
        x="11"
        y="12"
        width="42"
        height="40"
        rx="19"
        fill={accent}
        stroke="rgba(255,250,241,.92)"
        strokeWidth="2.5"
      />
      <rect x="18" y="12" width="35" height="40" rx="19" fill="rgba(255,255,255,.08)" />
      <rect x="12" y="22" width="22" height="12" rx="6" fill="#FFF9EF" />
      <text
        x="23"
        y="30.5"
        fill="#22252E"
        fontFamily="Nunito, sans-serif"
        fontSize="8"
        fontWeight="900"
        textAnchor="middle"
      >
        tiny
      </text>
      <rect x="21" y="31" width="7" height="12" rx="3.5" fill="#22252E" />
      <rect x="37" y="31" width="7" height="12" rx="3.5" fill="#22252E" />
      <path
        d="M24 47c2.6 3 13.4 3 16 0"
        fill="none"
        stroke="#22252E"
        strokeLinecap="round"
        strokeWidth="3"
      />
      <circle cx="47" cy="24" r="3.2" fill="#F6D57A" />
    </svg>
  )
}
