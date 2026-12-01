import { useEffect, useState } from 'react';

export function PageLoaderCurtain() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDone(true);
    }, 1850);

    return () => window.clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex overflow-hidden"
    >
      {/* Left White Curtain */}
      <div className="animate-curtain-left h-full w-1/2 shrink-0 bg-white" />

      {/* Right White Curtain */}
      <div className="animate-curtain-right h-full w-1/2 shrink-0 bg-white" />

      {/* Crisp Vertical Center Line Expanding from Middle */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="animate-curtain-line h-full w-[2px] bg-[#2C2C30]" />
      </div>
    </div>
  );
}
