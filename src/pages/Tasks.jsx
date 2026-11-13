import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { ReactFlow, Background, Controls, Handle, Position, MarkerType } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useStore, memberName } from "../store.js";
import EffortBadge from "../components/EffortBadge.jsx";
import { AvatarStack } from "../components/Avatar.jsx";
import TaskStatus from "../components/TaskStatus.jsx";
import TaskDialog from "../components/TaskDialog.jsx";
import AddTaskDialog from "../components/AddTaskDialog.jsx";

function TaskNode({ data }) {
  const { task, ownerText, ownerMembers } = data;
  const unowned = task.owners.length === 0;
  return (
    <div className={`relative w-64 cursor-pointer rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md ${unowned ? "border-amber-400" : "border-slate-200"}`}>
      {unowned && <span title="Needs an owner" aria-label="Needs an owner" className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-amber-500 text-xs font-bold text-white shadow">!</span>}
      <Handle type="target" position={Position.Left} className="!bg-slate-400" />
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold leading-snug">{task.title}</h3>
        <TaskStatus status={task.status} />
      </div>
      <p className="mt-2 text-xs text-slate-500">Due {task.due}</p>
      <div className="mt-0.5"><EffortBadge effort={task.effort} /></div>
      {unowned ? (
        <p className="mt-0.5 text-xs font-medium text-amber-700">No owner, needs someone</p>
      ) : (
        <div className="mt-1.5 flex items-center gap-2">
          <AvatarStack members={ownerMembers} size={24} />
          <span className="text-xs text-slate-500">{ownerText}</span>
        </div>
      )}
      <Handle type="source" position={Position.Right} className="!bg-slate-400" />
    </div>
  );
}

const nodeTypes = { task: TaskNode };

export default function Tasks() {
  const { tasks, members } = useStore();
  const location = useLocation();
  const [openId, setOpenId] = useState(location.state?.openId ?? null);
  const [adding, setAdding] = useState(!!location.state?.adding);

  useEffect(() => { if (location.state?.openId) setOpenId(location.state.openId);
    if (location.state?.adding) setAdding(true); }, [location.state]);

  const nodes = useMemo(
    () => tasks.map((t) => ({
      id: t.id, type: "task", position: t.pos, draggable: false,
      data: { task: t, ownerMembers: members.filter((m) => t.owners.includes(m.id)), ownerText: t.owners.length === members.length ? "Everyone" : t.owners.map((o) => memberName(members, o)).join(", ") },
    })),
    [tasks, members]
  );

  const edges = useMemo(
    () => tasks.flatMap((t) => t.dependsOn.map((d) => ({
      id: `${d}-${t.id}`, source: d, target: t.id,
      markerEnd: { type: MarkerType.ArrowClosed }, style: { stroke: "#94a3b8", strokeWidth: 1.5 },
    }))),
    [tasks]
  );

  const unownedCount = tasks.filter((t) => t.owners.length === 0).length;

  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h1 className="text-xl font-semibold">Tasks</h1>
          <p className="text-sm text-slate-500">Arrows point to the task that comes next. Select a task to see details or change its owner.</p>
        </div>
        <div className="flex items-center gap-3">
        <button onClick={() => setAdding(true)} className="rounded-md bg-brand px-3.5 py-2 text-sm font-medium text-white hover:opacity-90">Add task</button>
        {unownedCount > 0 && <span className="rounded-full bg-amber-50 px-3 py-1 text-sm text-amber-800 ring-1 ring-amber-300">{unownedCount} without an owner</span>}
        {unownedCount === 0 && <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm text-emerald-800 ring-1 ring-emerald-200">Every task has an owner</span>}
        </div>
      </div>

      <div className="h-[560px] overflow-hidden rounded-xl border border-slate-200 bg-white">
        <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView fitViewOptions={{ padding: 0.15 }}
          nodesDraggable={false} nodesConnectable={false} elementsSelectable={false}
          onNodeClick={(_, n) => setOpenId(n.id)} proOptions={{ hideAttribution: true }}>
          <Background gap={20} color="#e2e8f0" />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>

      {adding && <AddTaskDialog onClose={() => setAdding(false)} onCreated={(id) => setOpenId(id)} />}
      {openId && <TaskDialog taskId={openId} onClose={() => setOpenId(null)} />}
    </div>
  );
}
