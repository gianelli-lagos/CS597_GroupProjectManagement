function descendants(tasks, id) {
  const out = new Set();
  const stack = [id];
  while (stack.length) {
    const cur = stack.pop();
    tasks.forEach((t) => {
      if (t.dependsOn.includes(cur) && !out.has(t.id)) {
        out.add(t.id);
        stack.push(t.id);
      }
    });
  }
  return out;
}

// Numbered list; pass `done` on an item to show its completion status.
function Steps({ items }) {
  return (
    <ol className="grid gap-0.5">
      {items.map((it, i) => (
        <li key={it.id} className="flex items-baseline gap-2">
          <span className="text-slate-400">{i + 1}.</span>
          <span className="min-w-0 flex-1 truncate">{it.title}</span>
          {it.done !== undefined && (
            <span className={`shrink-0 text-xs ${it.done ? "font-medium text-emerald-700" : "text-slate-500"}`}>
              {it.done ? "✓ Done" : "Not done"}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

// selfId is set when editing an existing task (prevents dependency loops, shows what it unlocks).
export default function DependencyPicker({ tasks, selected, onToggle, selfId }) {
  const blocked = selfId ? descendants(tasks, selfId) : new Set();
  const others = tasks.filter((t) => t.id !== selfId);
  const leadsTo = selfId ? tasks.filter((t) => t.dependsOn.includes(selfId)) : [];

  const prereqs = (ids) =>
    ids
      .map((id) => tasks.find((t) => t.id === id))
      .filter(Boolean)
      .sort((a, b) => a.due.localeCompare(b.due))
      .map((t) => ({ id: t.id, title: t.title, done: t.status === "Complete" }));

  return (
    <fieldset className="text-sm">
      <legend className="mb-1 text-slate-500">Starts after (optional)</legend>

      <div className="mb-2 rounded-md bg-slate-50 px-3 py-2 text-slate-600">
        <p className="mb-1 font-medium text-ink">Waits for:</p>
        {selected.length === 0 ? (
          <p>Nothing. This task can start right away.</p>
        ) : (
          <Steps items={prereqs(selected)} />
        )}
        {leadsTo.length > 0 && (
          <div className="mt-2 border-t border-slate-200 pt-2">
            <p className="mb-1 font-medium text-ink">Unlocks:</p>
            <Steps items={leadsTo.map((t) => ({ id: t.id, title: t.title }))} />
          </div>
        )}
      </div>

      <div className="grid gap-1.5 sm:grid-cols-2">
        {others.map((t) => {
          const off = blocked.has(t.id);
          return (
            <label
              key={t.id}
              className={`flex items-start gap-2 rounded-md border px-3 py-2 ${
                off ? "border-slate-100 text-slate-400" : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              <input
                type="checkbox"
                className="mt-1"
                disabled={off}
                checked={selected.includes(t.id)}
                onChange={() => onToggle(t.id)}
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate">{t.title}</span>
                <span className="block text-xs text-slate-500">
                  {off ? (
                    "Would create a loop"
                  ) : t.dependsOn.length === 0 ? (
                    "No dependencies"
                  ) : (
                    <>
                      <span className="block font-medium">Waits for:</span>
                      <Steps items={prereqs(t.dependsOn)} />
                    </>
                  )}
                </span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}