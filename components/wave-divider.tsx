export function WaveDivider() {
  return (
    <div className="relative h-24 bg-black">
      <svg
        className="absolute bottom-0 w-full h-24 text-secondary"
        preserveAspectRatio="none"
        viewBox="0 0 1200 120"
        fill="currentColor"
      >
        <path d="M 0 60 Q 150 20 300 60 T 600 60 T 900 60 T 1200 60 L 1200 120 L 0 120 Z" />
      </svg>
      {/* Blue stroke overlay for outline effect */}
      <svg
        className="absolute bottom-0 w-full h-24 text-primary pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      >
        <path d="M 0 60 Q 150 20 300 60 T 600 60 T 900 60 T 1200 60" />
      </svg>
    </div>
  );
}
