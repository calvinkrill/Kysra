import React, { useState, useEffect } from "react";
import { Heart, MessageCircle, Edit2, Check, Sparkles, Smile, RefreshCw, Eye } from "lucide-react";
import { triggerHeartBurst } from "./HeartConfetti";

interface SharedLog {
  id: string;
  date: string;
  content: string;
  reactions: {
    love: number;
    smile: number;
    hug: number;
    star: number;
  };
}

export function SharedThoughts() {
  // Let Kenzu edit logs directly, while Kysra/baby can read and react!
  const [currentUser, setCurrentUser] = useState<"kenzu" | "kysra">(() => {
    return (localStorage.getItem("kenzu_kysra_role") as "kenzu" | "kysra") || "kysra";
  });

  const [logs, setLogs] = useState<SharedLog[]>(() => {
    const saved = localStorage.getItem("kenzu_kysra_shared_logs");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    // Beautiful initial starter logs
    return [
      {
        id: "log-1",
        date: "Monday, June 15, 2026",
        content: "I missed your voice so much today, my beautiful baby. Long distance is hard, but talking to you makes every mile fade away. I cannot wait for our phone conversation tonight! I am counting down the hours! ❤️",
        reactions: { love: 12, smile: 8, hug: 15, star: 5 }
      },
      {
        id: "log-2",
        date: "Sunday, June 14, 2026",
        content: "Drafting our sweet private space. I want this website to always hold your hand whenever you feel lonely. You make me so incredibly happy baby. Sleep well and have sweet dreams!",
        reactions: { love: 9, smile: 7, hug: 10, star: 4 }
      }
    ];
  });

  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [newLogContent, setNewLogContent] = useState("");
  const [showAddNew, setShowAddNew] = useState(false);

  useEffect(() => {
    localStorage.setItem("kenzu_kysra_shared_logs", JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem("kenzu_kysra_role", currentUser);
  }, [currentUser]);

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogContent.trim()) return;

    const todayStr = new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });

    const newLog: SharedLog = {
      id: `log-${Date.now()}`,
      date: todayStr,
      content: newLogContent.trim(),
      reactions: { love: 0, smile: 0, hug: 0, star: 0 }
    };

    setLogs((prev) => [newLog, ...prev]);
    setNewLogContent("");
    setShowAddNew(false);
    triggerHeartBurst();
  };

  const startEdit = (log: SharedLog) => {
    setIsEditing(log.id);
    setEditContent(log.content);
  };

  const handleSaveEdit = (id: string) => {
    setLogs((prev) =>
      prev.map((l) => (l.id === id ? { ...l, content: editContent } : l))
    );
    setIsEditing(null);
    setEditContent("");
  };

  const handleReact = (id: string, type: "love" | "smile" | "hug" | "star", e: React.MouseEvent) => {
    setLogs((prev) =>
      prev.map((l) => {
        if (l.id === id) {
          return {
            ...l,
            reactions: {
              ...l.reactions,
              [type]: l.reactions[type] + 1
            }
          };
        }
        return l;
      })
    );
    triggerHeartBurst(e.clientX, e.clientY);
  };

  const [babyMood, setBabyMood] = useState<{ emoji: string; label: string; time: string }>(() => {
    const saved = localStorage.getItem("kenzu_kysra_baby_mood");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return { emoji: "💖", label: "Loving you endless amounts!", time: "Today" };
  });

  const moodsList = [
    { emoji: "😊", label: "Very happy & thinking of you!" },
    { emoji: "🥺", label: "Missing you like crazy! wish you were here" },
    { emoji: "😴", label: "Super sleepy but happy to talk to you" },
    { emoji: "📚", label: "Busy working/studying, but sending love" },
    { emoji: "🤗", label: "A bit tired and needing Kenzu's warm hugs" }
  ];

  useEffect(() => {
    const syncMood = (e: StorageEvent) => {
      if (e.key === "kenzu_kysra_baby_mood" && e.newValue) {
        try {
          setBabyMood(JSON.parse(e.newValue));
        } catch (err) {}
      }
    };
    window.addEventListener("storage", syncMood);
    return () => window.removeEventListener("storage", syncMood);
  }, []);

  const selectMood = (mood: typeof moodsList[0], e: React.MouseEvent) => {
    const newMood = {
      emoji: mood.emoji,
      label: mood.label,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
    setBabyMood(newMood);
    localStorage.setItem("kenzu_kysra_baby_mood", JSON.stringify(newMood));
    triggerHeartBurst(e.clientX, e.clientY);
  };

  return (
    <div id="shared-thoughts-module" className="glossy-panel p-6 rounded-2xl border border-red-500/15 relative overflow-hidden bg-neutral-950/20">
      
      {/* Top Header */}
      <div className="flex justify-between items-center pb-4 mb-4 border-b border-red-500/10">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-red-400" />
          <div>
            <h2 className="font-serif text-base font-bold text-neutral-100">Kenzu's Daily Logs</h2>
            <p className="text-[10px] text-neutral-400 font-normal">Our interactive shared thoughts wall</p>
          </div>
        </div>

        {/* Role Selector Button to toggle between Kenzu and Kysra for simulation */}
        <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 p-0.5 rounded-lg text-[10px]">
          <button
            onClick={() => {
              setCurrentUser("kysra");
              triggerHeartBurst();
            }}
            className={`px-2 py-1 rounded transition-all cursor-pointer ${
              currentUser === "kysra"
                ? "bg-rose-950 text-rose-300 font-bold border border-red-500/20"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Kysra View 🌸
          </button>
          <button
            onClick={() => {
              setCurrentUser("kenzu");
              triggerHeartBurst();
            }}
            className={`px-2 py-1 rounded transition-all cursor-pointer ${
              currentUser === "kenzu"
                ? "bg-red-950 text-red-300 font-bold border border-red-500/20"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            Kenzu Editor ✏️
          </button>
        </div>
      </div>

      {/* Live Mood Status Indicator Card for Kenzu / Interactive Voter for Kysra */}
      <div className="mb-4 bg-gradient-to-r from-red-950/30 to-rose-950/20 p-4 rounded-xl border border-red-500/10">
        {currentUser === "kenzu" ? (
          <div>
            <span className="text-[9px] uppercase tracking-wider font-bold text-rose-400 block mb-1">
              🌸 Baby Kysra's Live Mood Indicator:
            </span>
            <div className="flex items-center gap-3">
              <span className="text-3xl animate-bounce duration-1000 select-none">{babyMood.emoji}</span>
              <div>
                <p className="text-xs font-semibold text-neutral-200">{babyMood.label}</p>
                <p className="text-[9px] text-zinc-500 mt-0.5">Updated at {babyMood.time}</p>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <span className="text-[9px] uppercase tracking-wider font-bold text-rose-400 block mb-2">
              💌 How are you feeling right now, baby?
            </span>
            <div className="flex flex-wrap gap-2 mb-3">
              {moodsList.map((mood) => (
                <button
                  key={mood.label}
                  onClick={(e) => selectMood(mood, e)}
                  className={`px-2.5 py-1.5 rounded-lg border text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                    babyMood.emoji === mood.emoji
                      ? "bg-rose-900/40 border-red-500/50 text-rose-200 font-bold"
                      : "bg-neutral-900/60 border-neutral-800 text-neutral-300 hover:border-red-500/20 hover:bg-red-950/20"
                  }`}
                >
                  <span>{mood.emoji}</span>
                </button>
              ))}
            </div>
            <div className="text-[10px] text-zinc-400 flex items-center gap-1.5 bg-neutral-950/40 px-2.5 py-1 rounded-md">
              <span className="font-mono text-rose-300">Active Mood:</span>
              <span>{babyMood.emoji} {babyMood.label}</span>
            </div>
          </div>
        )}
      </div>

      {/* Role Notice */}
      <div className="text-[10px] text-zinc-400 mb-4 bg-neutral-950/40 py-1.5 px-3 rounded-lg flex items-center justify-between">
        <span className="font-normal">
          {currentUser === "kenzu" ? (
            <span className="text-red-300">★ Editing Mode: You can write or edit daily updates for your baby!</span>
          ) : (
            <span className="text-zinc-400">♥ View Mode: Read what Kenzu wrote and leave reactions to show him some love!</span>
          )}
        </span>
      </div>

      {/* Kenzu Add Log Form */}
      {currentUser === "kenzu" && !showAddNew && (
        <button
          onClick={() => setShowAddNew(true)}
          className="w-full mb-4 py-2 px-3 rounded-xl bg-red-950/40 hover:bg-red-900/30 text-rose-300 border border-red-500/20 hover:border-red-500/50 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" /> Write Today's Daily Log
        </button>
      )}

      {currentUser === "kenzu" && showAddNew && (
        <form onSubmit={handleAddLog} className="mb-6 p-4 rounded-xl bg-neutral-950/40 border border-red-500/20 space-y-3">
          <h3 className="text-xs font-bold text-rose-300">Write Today's Heartfelt thoughts</h3>
          <textarea
            value={newLogContent}
            onChange={(e) => setNewLogContent(e.target.value)}
            placeholder="Type your message sweet and simple... (e.g., 'I miss you, baby!')"
            className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-500/40 focus:outline-none p-3 rounded-lg text-xs leading-relaxed text-zinc-100 h-24 resize-none"
            maxLength={350}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setShowAddNew(false);
                setNewLogContent("");
              }}
              className="text-[10px] text-zinc-500 hover:text-zinc-300 px-3 py-1.5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="text-[11px] font-bold bg-red-800 hover:bg-rose-700 text-white rounded-lg px-4 py-1.5 border border-red-500/20 cursor-pointer"
            >
              Post to Wall
            </button>
          </div>
        </form>
      )}

      {/* Shared Logs Wall */}
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
        {logs.length === 0 ? (
          <div className="text-center py-8 text-neutral-500 text-xs">
            No logs written yet. Share your daily thoughts of love!
          </div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="p-4 rounded-xl bg-neutral-950/30 border border-red-500/5 hover:border-red-500/15 transition-all">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-zinc-500 font-mono">{log.date}</span>
                
                {/* Edit Button for Kenzu */}
                {currentUser === "kenzu" && isEditing !== log.id && (
                  <button
                    onClick={() => startEdit(log)}
                    className="p-1 text-zinc-500 hover:text-rose-300 rounded hover:bg-neutral-950"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Log Content / Edit Interface */}
              {isEditing === log.id ? (
                <div className="space-y-2">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full bg-neutral-900 border border-red-500/30 p-2 rounded text-xs select-text focus:outline-none text-zinc-100"
                    rows={3}
                  />
                  <div className="flex justify-end gap-1.5">
                    <button
                      onClick={() => setIsEditing(null)}
                      className="text-[10px] text-zinc-500 hover:text-zinc-300 px-2.5 py-1"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveEdit(log.id)}
                      className="text-[10px] bg-red-950 border border-red-500/30 text-rose-300 rounded px-2.5 py-1 cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-neutral-200 leading-relaxed font-normal whitespace-pre-wrap">
                  {log.content}
                </p>
              )}

              {/* Interactive Reaction Row */}
              <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-red-500/5">
                <span className="text-[9px] text-zinc-500 font-medium uppercase tracking-wide mr-1 select-none">
                  Kysra's reactions:
                </span>
                
                {/* Heart React */}
                <button
                  onClick={(e) => handleReact(log.id, "love", e)}
                  disabled={currentUser === "kenzu"}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all text-xs border cursor-pointer ${
                    log.reactions.love > 0
                      ? "bg-red-950/40 border-red-500/20 text-rose-300 hover:border-red-500/50"
                      : "bg-neutral-900/40 border-transparent text-neutral-400 hover:text-rose-300"
                  }`}
                  title="I Love You"
                >
                  <span className="text-xs">❤️</span>
                  <span className="text-[10px] font-bold">{log.reactions.love}</span>
                </button>

                {/* Smile React */}
                <button
                  onClick={(e) => handleReact(log.id, "smile", e)}
                  disabled={currentUser === "kenzu"}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all text-xs border cursor-pointer ${
                    log.reactions.smile > 0
                      ? "bg-amber-950/40 border-amber-500/20 text-amber-300 hover:border-amber-500/50"
                      : "bg-neutral-900/40 border-transparent text-neutral-400 hover:text-amber-300"
                  }`}
                  title="You make me smile"
                >
                  <span className="text-xs">😊</span>
                  <span className="text-[10px] font-bold">{log.reactions.smile}</span>
                </button>

                {/* Hug React */}
                <button
                  onClick={(e) => handleReact(log.id, "hug", e)}
                  disabled={currentUser === "kenzu"}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all text-xs border cursor-pointer ${
                    log.reactions.hug > 0
                      ? "bg-transparent border-pink-500/20 text-pink-300 hover:border-pink-500/50"
                      : "bg-neutral-900/40 border-transparent text-neutral-400 hover:text-pink-300"
                  }`}
                  title="Sending warm hugs"
                >
                  <span className="text-xs">🤗</span>
                  <span className="text-[10px] font-bold">{log.reactions.hug}</span>
                </button>

                {/* Star React */}
                <button
                  onClick={(e) => handleReact(log.id, "star", e)}
                  disabled={currentUser === "kenzu"}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all text-xs border cursor-pointer ${
                    log.reactions.star > 0
                      ? "bg-yellow-950/40 border-yellow-500/20 text-yellow-300 hover:border-yellow-500/50"
                      : "bg-neutral-900/40 border-transparent text-neutral-400 hover:text-yellow-300"
                  }`}
                  title="You shine bright"
                >
                  <span className="text-xs">✨</span>
                  <span className="text-[10px] font-bold">{log.reactions.star}</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
