export default function ProjectPreview({ project, featured = false }) {
  const height = featured ? 'h-52 sm:h-64 lg:h-full lg:min-h-[280px]' : 'h-44 sm:h-52';

  return (
    <div
      className={`relative overflow-hidden bg-slate-950 bg-gradient-to-br ${project.gradient} ${height}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:22px_22px]" />

      {project.id === 'crackint' && <CrackIntPreview />}
      {project.id === 'notesgenie' && (
        <div className="relative flex h-full items-center justify-center p-6">
          <div className="w-full max-w-xs rounded-xl border border-white/10 bg-black/25 p-4 text-xs text-sky-200">
            <strong>NotesGenie</strong>
            <p className="my-3 text-slate-200">Operating Systems.pdf</p>
            <div className="flex gap-2">{['Ask', 'Quiz', 'Assess'].map(label => <span key={label} className="rounded bg-sky-400/10 px-2 py-1">{label}</span>)}</div>
          </div>
        </div>
      )}
      {project.id === 'sai-ram' && <DiagnosticPreview />}
      {project.id === 'protodo' && <TodoPreview />}
    </div>
  );
}

function CrackIntPreview() {
  return (
    <div className="relative z-10 flex h-full items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-xl border border-white/10 bg-black/30 p-4 font-mono text-[11px] text-slate-300 shadow-xl backdrop-blur-sm">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-[10px] text-slate-400">interview.session</span>
        </div>
        <p>
          <span className="text-violet-300">role</span>: Frontend Engineer
        </p>
        <p className="mt-1">
          <span className="text-violet-300">difficulty</span>: Medium
        </p>
        <p className="mt-3 text-slate-400">$ generate --questions 5</p>
        <p className="mt-1 text-emerald-300">Gemini + AssemblyAI ready</p>
      </div>
    </div>
  );
}

function DiagnosticPreview() {
  return (
    <div className="relative z-10 flex h-full items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-xl border border-white/10 bg-white/5 p-4 shadow-xl backdrop-blur-sm">
        <p className="text-xs font-semibold tracking-wide text-emerald-200">SRI SAI RAM</p>
        <p className="mt-1 text-[11px] text-slate-300">Diagnostic Centre</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {['Lab Tests', 'Book a test', 'History', 'Admin'].map((item) => (
            <div
              key={item}
              className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-center text-[11px] text-slate-200"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TodoPreview() {
  return (
    <div className="relative z-10 flex h-full items-center justify-center p-6">
      <div className="w-full max-w-xs rounded-xl border border-white/10 bg-black/25 p-4 shadow-xl backdrop-blur-sm">
        <p className="text-xs font-semibold text-sky-200">ProTodo</p>
        <ul className="mt-3 space-y-2 text-[11px] text-slate-200">
          <li className="flex items-center gap-2">
            <span className="h-3 w-3 rounded border border-sky-300/70 bg-sky-400/40" />
            <span className="line-through opacity-60">Review DSA notes</span>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-3 w-3 rounded border border-white/30" />
            Ship portfolio updates
          </li>
          <li className="flex items-center gap-2">
            <span className="h-3 w-3 rounded border border-white/30" />
            Practice LeetCode
          </li>
        </ul>
      </div>
    </div>
  );
}
