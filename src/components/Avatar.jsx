import { useState } from "react";
import { avatarUrls } from "./avatars.js";

// avatar stack based on 21st.dev, falls back to initials
export function Avatar({ member, size = 40 }) {
  const [failed, setFailed] = useState(false);
  const url = avatarUrls[member.id];
  const style = { width: size, height: size };
  if (!url || failed) {
    return (
      <span title={member.name} style={{ ...style, fontSize: size * 0.4 }}
        className="grid shrink-0 place-items-center rounded-full bg-slate-200 font-semibold text-slate-600 ring-2 ring-white">
        {member.name[0]}
      </span>
    );
  }
  return (
    <img src={url} alt={member.name} title={member.name} width={size} height={size} style={style}
      onError={() => setFailed(true)} className="shrink-0 rounded-full object-cover ring-2 ring-white" />
  );
}

export function AvatarStack({ members, size = 40 }) {
  return (
    <div className="flex -space-x-3">
      {members.map((m) => <Avatar key={m.id} member={m} size={size} />)}
    </div>
  );
}
