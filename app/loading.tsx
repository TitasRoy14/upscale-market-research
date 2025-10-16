export default function Loading() {
  return (
    <main className="flex items-center justify-center min-h-screen px-4">
      <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2 flex items-center gap-1">
        Just a moment
        <span className="mt-2 flex gap-1">
          <span className="w-2 h-2 bg-slate-800 rounded-full animate-bounce [animation-delay:0ms]"></span>
          <span className="w-2 h-2 bg-slate-800 rounded-full animate-bounce [animation-delay:150ms]"></span>
          <span className="w-2 h-2 bg-slate-800 rounded-full animate-bounce [animation-delay:300ms]"></span>
        </span>
      </h1>
    </main>
  );
}
