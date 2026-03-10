export default function Loading() {
  return (
    <main className="flex items-center justify-center min-h-screen px-4 bg-white relative overflow-hidden">
      {/* Subtle ambient background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2C8EBF]/[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#1BA5D0]/[0.02] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Animated logo mark */}
        <div className="relative">
          {/* Outer ring */}
          <div className="w-20 h-20 rounded-2xl border-2 border-[#D6E3EF]/40 flex items-center justify-center animate-[pulse_2.5s_ease-in-out_infinite]">
            {/* Inner gradient box */}
            <div className="w-12 h-12 bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] rounded-xl flex items-center justify-center shadow-lg shadow-[#2C8EBF]/20 animate-[spin_8s_linear_infinite]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="animate-[spin_8s_linear_infinite_reverse]">
                <rect x="4" y="14" width="4" height="6" rx="1" fill="white" opacity="0.9" />
                <rect x="10" y="8" width="4" height="12" rx="1" fill="white" />
                <rect x="16" y="4" width="4" height="16" rx="1" fill="white" opacity="0.9" />
              </svg>
            </div>
          </div>

          {/* Orbiting dot */}
          <div className="absolute inset-0 animate-[spin_3s_linear_infinite]">
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-gradient-to-br from-[#2C8EBF] to-[#1BA5D0] rounded-full shadow-md shadow-[#2C8EBF]/30" />
          </div>
        </div>

        {/* Text */}
        <div className="text-center space-y-2">
          <h1 className="text-lg font-semibold text-[#28305F] tracking-tight">
            Loading
            <span className="inline-flex ml-1 gap-[3px] translate-y-[-1px]">
              <span className="w-1.5 h-1.5 bg-[#2C8EBF] rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 bg-[#2C8EBF] rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 bg-[#1BA5D0] rounded-full animate-bounce [animation-delay:300ms]" />
            </span>
          </h1>
          <p className="text-sm text-[#28305F]/35">
            Preparing your experience
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-48 h-1 bg-[#D6E3EF]/30 rounded-full overflow-hidden">
          <div className="h-full w-2/3 bg-gradient-to-r from-[#2C8EBF] to-[#1BA5D0] rounded-full animate-[loading_1.8s_ease-in-out_infinite]" />
        </div>
      </div>

      {/* Inline keyframes */}
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); width: 40%; }
          50% { transform: translateX(60%); width: 60%; }
          100% { transform: translateX(200%); width: 40%; }
        }
      `}</style>
    </main>
  );
}