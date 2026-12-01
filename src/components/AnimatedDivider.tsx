import type { CSSProperties } from 'react';

interface AnimatedDividerProps {
  width?: number;
  className?: string;
}

export function AnimatedDivider({
  width = 72,
  className = '',
}: AnimatedDividerProps) {
  const safeWidth = Math.max(width, 40);
  const maxTravel = Math.max(safeWidth - 14, 3);
  const shuttleStyle = {
    '--divider-travel': `${maxTravel}px`,
  } as CSSProperties;

  return (
    <div
      className={`flex items-center py-0.5 ${className}`.trim()}
      aria-hidden="true"
    >
      <div
        style={{ width: `${safeWidth}px` }}
        className="relative h-[3px] overflow-hidden rounded-full bg-[#2864E8]"
      >
        <div
          style={shuttleStyle}
          className="animate-divider-shuttle absolute inset-y-0 left-0 flex w-[11px] items-center justify-center bg-[#1E1E20]"
        >
          <span className="h-[3px] w-[3px] rounded-full bg-[#2864E8]" />
        </div>
      </div>
    </div>
  );
}