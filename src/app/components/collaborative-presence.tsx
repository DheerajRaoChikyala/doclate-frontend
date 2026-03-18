import { useState, useEffect, useRef } from "react";
import { Users, Circle } from "lucide-react";

interface Collaborator {
  id: string;
  name: string;
  initials: string;
  color: string;
  cursorColor: string;
  status: "active" | "idle" | "viewing";
  location: string; // which section they're viewing
  lastActive: number; // timestamp
}

const mockCollaborators: Collaborator[] = [
  {
    id: "c1",
    name: "Arjun Mehta",
    initials: "AM",
    color: "bg-blue-500",
    cursorColor: "#3b82f6",
    status: "active",
    location: "Line Items Table",
    lastActive: Date.now(),
  },
  {
    id: "c2",
    name: "Kavita Rao",
    initials: "KR",
    color: "bg-violet-500",
    cursorColor: "#8b5cf6",
    status: "idle",
    location: "Tax Summary",
    lastActive: Date.now() - 120000,
  },
  {
    id: "c3",
    name: "Ravi Kumar",
    initials: "RK",
    color: "bg-emerald-500",
    cursorColor: "#10b981",
    status: "viewing",
    location: "Company Header",
    lastActive: Date.now() - 30000,
  },
];

// Toolbar presence avatars
export function PresenceAvatars() {
  const [collaborators, setCollaborators] = useState(mockCollaborators);
  const [showPopover, setShowPopover] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Simulate presence changes
  useEffect(() => {
    const interval = setInterval(() => {
      setCollaborators((prev) =>
        prev.map((c) => ({
          ...c,
          status:
            c.id === "c1"
              ? "active"
              : Math.random() > 0.5
              ? "active"
              : Math.random() > 0.5
              ? "idle"
              : "viewing",
          lastActive: c.status === "active" ? Date.now() : c.lastActive,
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Close popover on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setShowPopover(false);
      }
    };
    if (showPopover) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [showPopover]);

  const activeCount = collaborators.filter((c) => c.status === "active").length;

  const statusDotColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-400 ring-emerald-100";
      case "idle":
        return "bg-amber-400 ring-amber-100";
      case "viewing":
        return "bg-blue-400 ring-blue-100";
      default:
        return "bg-gray-400 ring-gray-100";
    }
  };

  const statusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Editing";
      case "idle":
        return "Idle";
      case "viewing":
        return "Viewing";
      default:
        return "Offline";
    }
  };

  const timeSince = (ts: number) => {
    const diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className="relative" ref={popoverRef}>
      <button
        onClick={() => setShowPopover(!showPopover)}
        className="flex items-center gap-1.5 px-2 py-1 hover:bg-gray-100 rounded-lg transition-colors"
      >
        {/* Stacked avatars */}
        <div className="flex -space-x-1.5">
          {collaborators.slice(0, 3).map((c) => (
            <div
              key={c.id}
              className={`relative w-6 h-6 ${c.color} rounded-full flex items-center justify-center text-[9px] text-white ring-2 ring-white`}
              style={{ fontWeight: 600 }}
              title={c.name}
            >
              {c.initials}
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full ring-1 ring-white ${statusDotColor(c.status)}`}
              />
            </div>
          ))}
        </div>
        <span className="text-[11px] text-muted-foreground ml-1">
          {activeCount + 1} online
        </span>
      </button>

      {/* Popover */}
      {showPopover && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-30">
          <div className="px-3 py-2 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-gray-500" />
              <span className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>
                Active Collaborators
              </span>
            </div>
          </div>

          {/* Current user */}
          <div className="px-3 py-2.5 flex items-center gap-3 hover:bg-gray-50">
            <div className="relative">
              <div className="w-8 h-8 bg-[#030213] rounded-full flex items-center justify-center text-[10px] text-white" style={{ fontWeight: 600 }}>
                PS
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>Priya Sharma</span>
                <span className="text-[9px] text-muted-foreground bg-gray-100 px-1.5 py-0.5 rounded">You</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Editing · Party Details</p>
            </div>
            <span className="text-[10px] text-emerald-600" style={{ fontWeight: 500 }}>Editing</span>
          </div>

          {/* Other collaborators */}
          {collaborators.map((c) => (
            <div key={c.id} className="px-3 py-2.5 flex items-center gap-3 hover:bg-gray-50">
              <div className="relative">
                <div
                  className={`w-8 h-8 ${c.color} rounded-full flex items-center justify-center text-[10px] text-white`}
                  style={{ fontWeight: 600 }}
                >
                  {c.initials}
                </div>
                <span
                  className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${statusDotColor(c.status)}`}
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[12px] text-gray-900" style={{ fontWeight: 500 }}>
                  {c.name}
                </span>
                <p className="text-[10px] text-muted-foreground">
                  {statusLabel(c.status)} · {c.location}
                </p>
              </div>
              <span className="text-[10px] text-muted-foreground">{timeSince(c.lastActive)}</span>
            </div>
          ))}

          <div className="px-3 pt-2 pb-1 border-t border-gray-100 mt-1">
            <p className="text-[10px] text-muted-foreground">
              Cursors are color-coded per collaborator in the canvas.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// Canvas cursor overlays
export function CollaborativeCursors() {
  const [cursors, setCursors] = useState([
    { id: "c1", name: "Arjun M.", color: "#3b82f6", x: 45, y: 52, visible: true },
    { id: "c3", name: "Ravi K.", color: "#10b981", x: 20, y: 12, visible: true },
  ]);

  // Animate cursor movements
  useEffect(() => {
    const interval = setInterval(() => {
      setCursors((prev) =>
        prev.map((c) => ({
          ...c,
          x: Math.min(90, Math.max(5, c.x + (Math.random() - 0.5) * 6)),
          y: Math.min(90, Math.max(5, c.y + (Math.random() - 0.5) * 4)),
        }))
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {cursors.map((cursor) => (
        <div
          key={cursor.id}
          className="absolute pointer-events-none transition-all duration-[1500ms] ease-in-out z-20"
          style={{
            left: `${cursor.x}%`,
            top: `${cursor.y}%`,
          }}
        >
          {/* Cursor SVG */}
          <svg
            width="16"
            height="20"
            viewBox="0 0 16 20"
            fill="none"
            style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.15))" }}
          >
            <path
              d="M0.5 0.5L15 10.5L8 11.5L5 19L0.5 0.5Z"
              fill={cursor.color}
              stroke="white"
              strokeWidth="1"
            />
          </svg>
          {/* Name label */}
          <div
            className="absolute left-4 -top-0.5 px-1.5 py-0.5 rounded text-[9px] text-white whitespace-nowrap shadow-sm"
            style={{ backgroundColor: cursor.color, fontWeight: 500 }}
          >
            {cursor.name}
          </div>
        </div>
      ))}
    </>
  );
}

// Selection highlight (shows colored border around blocks being edited by others)
export function CollaborativeHighlight({
  section,
  editorName,
  color,
}: {
  section: string;
  editorName: string;
  color: string;
}) {
  return (
    <div
      className="absolute inset-0 pointer-events-none rounded-lg border-2 z-10"
      style={{ borderColor: color }}
    >
      <div
        className="absolute -top-5 left-2 px-1.5 py-0.5 rounded text-[9px] text-white whitespace-nowrap"
        style={{ backgroundColor: color, fontWeight: 500 }}
      >
        {editorName}
      </div>
    </div>
  );
}
