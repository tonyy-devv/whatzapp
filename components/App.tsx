"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  PEOPLE, SELF_AV, CALLS, CHANNELS, REPLIES,
  type Chat, type Msg, type TextMsg, type MsgStatus, type Person,
} from "@/lib/data";
import { WALLPAPER, LINK_IMAGES } from "@/lib/art";
import {
  type Scheduled, loadState, saveState, resetState, defaultState,
  genId, initialsFrom, pickAvatar, timeToTimestamp, fmtClock,
} from "@/lib/store";
import { registerSW, requestNotif, notifPermission, showNotif } from "@/lib/notify";
import * as I from "./icons";
import CommunityArt from "./CommunityArt";
import Backstage from "./Backstage";

type TabId = "updates" | "calls" | "communities" | "chats" | "you";

function Avatar({ bg, label, cls = "" }: { bg: string; label?: string; cls?: string }) {
  return <div className={`avatar ${cls}`} style={{ background: bg }}>{label}</div>;
}

const Tick = () => <span className="tick">✓✓</span>;

/* iOS bubble tail (outgoing orientation; mirrored for incoming via CSS) */
function TailSvg({ color }: { color: string }) {
  return (
    <svg className="tailsvg" viewBox="0 0 12 17" aria-hidden>
      <path d="M0 0C.4 8.6 3.6 14 11.6 16.6 7.4 17.2 3 16.6 0 14.6Z" fill={color} />
    </svg>
  );
}

/* linkify URLs + underline dates like iOS data detectors */
const TOKEN = /(https?:\/\/[^\s]+|\b[A-Z][a-z]{1,2}\. \d{2}\.\d{2}\.\d{4})/g;
function inline(text: string, keyBase: string) {
  const parts = text.split(TOKEN);
  return parts.map((p, i) => {
    if (!p) return null;
    if (/^https?:\/\//.test(p)) return <a key={keyBase + i} className="lnk">{p.replace(/([/?=-])/g, "$1\u200b")}</a>;
    if (/^[A-Z][a-z]{1,2}\. \d{2}\.\d{2}\.\d{4}$/.test(p)) return <span key={keyBase + i} className="dt">{p}</span>;
    return <React.Fragment key={keyBase + i}>{p}</React.Fragment>;
  });
}
function RichText({ text, meta }: { text: string; meta: React.ReactNode }) {
  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];
  let bullets: string[] = [];
  const flush = (k: number) => {
    if (bullets.length) {
      blocks.push(<ul key={"u" + k}>{bullets.map((b, i) => <li key={i}>{inline(b, `b${k}-${i}-`)}</li>)}</ul>);
      bullets = [];
    }
  };
  lines.forEach((ln, i) => {
    if (ln.startsWith("• ")) bullets.push(ln.slice(2));
    else {
      flush(i);
      const last = i === lines.length - 1;
      blocks.push(<div key={"l" + i}>{inline(ln, `l${i}-`)}{last && meta}</div>);
    }
  });
  flush(lines.length);
  if (lines[lines.length - 1].startsWith("• ")) blocks.push(<div key="m">{meta}</div>);
  return <>{blocks}</>;
}

function IRow({ icon, title, sub, value, right, lines, onClick }: {
  icon: React.ReactNode; title: string; sub?: string; value?: string;
  right?: React.ReactNode; lines?: number; onClick?: () => void;
}) {
  const cls = sub ? (lines === 3 ? " three" : " two") : "";
  return (
    <button className={`irow${cls}`} onClick={onClick}>
      <span className="ii">{icon}</span>
      <span className="ib">
        <span style={{ minWidth: 0 }}>
          <span className="it" style={{ display: "block" }}>{title}</span>
          {sub && <span className="is" style={{ display: "block" }}>{sub}</span>}
        </span>
        {right ?? <span className="iv">{value}<I.Chevron /></span>}
      </span>
    </button>
  );
}

export default function App() {
  const [tab, setTabRaw] = useState<TabId>("chats");
  const [leaving, setLeaving] = useState<TabId | null>(null);
  const [commKey, setCommKey] = useState(0);
  const leaveTimer = useRef<ReturnType<typeof setTimeout>>();
  function setTab(next: TabId) {
    if (next === tab) return;
    setLeaving(tab);
    setTabRaw(next);
    if (next === "communities") setCommKey((k) => k + 1);
    clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setLeaving(null), 220);
  }
  const scr = (id: TabId) => `screen tabscreen${tab === id ? " active" : ""}${leaving === id ? " leaving" : ""}`;
  const [people, setPeople] = useState<Record<string, Person>>(() => defaultState().people);
  const [chats, setChats] = useState<Chat[]>(() => defaultState().chats);
  const [threads, setThreads] = useState<Record<string, Msg[]>>(() => defaultState().threads);
  const [scheduled, setScheduled] = useState<Scheduled[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [bkOpen, setBkOpen] = useState(false);
  const [bkShown, setBkShown] = useState(false);
  const [notif, setNotif] = useState<NotificationPermission | "unsupported">("default");
  const pressTimer = useRef<ReturnType<typeof setTimeout>>();

  const [convoId, setConvoId] = useState<string | null>(null);
  const [convoShown, setConvoShown] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactShown, setContactShown] = useState(false);
  const [locked, setLocked] = useState(false);

  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState<string | null>(null);
  const [fresh, setFresh] = useState<number>(-1); // index of newest message (animate only it)
  const [toast, setToast] = useState("");
  const [clock, setClock] = useState("15:43");

  const bodyRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const t = () => {
      const n = new Date();
      setClock(`${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`);
    };
    t();
    const id = setInterval(t, 10000);
    return () => clearInterval(id);
  }, []);

  // hydrate persisted state, register SW, read notif permission
  useEffect(() => {
    const st = loadState();
    setPeople(st.people); setChats(st.chats); setThreads(st.threads); setScheduled(st.scheduled);
    setHydrated(true);
    setNotif(notifPermission());
    registerSW();
  }, []);

  // persist on change (after hydration)
  useEffect(() => {
    if (hydrated) saveState({ people, chats, threads, scheduled });
  }, [hydrated, people, chats, threads, scheduled]);

  // deliver scheduled messages whose time has arrived
  useEffect(() => {
    if (!hydrated) return;
    const iv = setInterval(() => {
      const now = Date.now();
      scheduled.forEach((sc) => { if (!sc.delivered && sc.at <= now) deliver(sc); });
    }, 2000);
    return () => clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, scheduled, people, convoId]);

  function deliver(sc: Scheduled) {
    const hhmm = fmtClock(sc.at);
    setThreads((t) => ({ ...t, [sc.contactId]: [...(t[sc.contactId] || []), { s: "in", t: sc.text, m: hhmm }] }));
    const open = convoId === sc.contactId;
    setChats((cs) => {
      const ex = cs.find((c) => c.id === sc.contactId);
      const base: Chat = ex ?? { id: sc.contactId, time: hhmm, unread: 0, preview: { text: "" } };
      const updated: Chat = { ...base, time: hhmm, preview: { text: sc.text }, unread: open ? 0 : base.unread + 1 };
      return [updated, ...cs.filter((c) => c.id !== sc.contactId)];
    });
    setScheduled((list) => list.map((x) => (x.id === sc.id ? { ...x, delivered: true } : x)));
    showNotif(people[sc.contactId]?.name || "Message", sc.text, sc.contactId);
    if (open) scrollBottom();
  }

  // ---- backstage ----
  function openBk() { setBkOpen(true); requestAnimationFrame(() => setBkShown(true)); }
  function closeBk() { setBkShown(false); setTimeout(() => setBkOpen(false), 300); }
  function pressStart() { clearTimeout(pressTimer.current); pressTimer.current = setTimeout(openBk, 850); }
  function pressEnd() { clearTimeout(pressTimer.current); }

  function addContact(name: string) {
    const id = genId();
    const seed = Object.keys(people).length;
    setPeople((pp) => ({ ...pp, [id]: { name, phone: "", av: pickAvatar(seed), init: initialsFrom(name) } }));
    setChats((cs) => [{ id, time: "", unread: 0, preview: { text: "" } }, ...cs]);
    setThreads((t) => ({ ...t, [id]: [] }));
    return id;
  }
  function renameContact(id: string, name: string) {
    setPeople((pp) => ({ ...pp, [id]: { ...pp[id], name, init: initialsFrom(name || "?") } }));
  }
  function removeContact(id: string) {
    setPeople((pp) => { const n = { ...pp }; delete n[id]; return n; });
    setChats((cs) => cs.filter((c) => c.id !== id));
    setThreads((t) => { const n = { ...t }; delete n[id]; return n; });
    setScheduled((sl) => sl.filter((x) => x.contactId !== id));
    if (convoId === id) closeConvo();
  }
  function schedule(contactId: string, text: string, hhmm: string) {
    setScheduled((sl) => [...sl, { id: genId("s"), contactId, text, at: timeToTimestamp(hhmm), delivered: false }]);
  }
  function unschedule(id: string) { setScheduled((sl) => sl.filter((x) => x.id !== id)); }
  async function enableNotif() { setNotif(await requestNotif()); }
  function resetAll() {
    resetState();
    const d = defaultState();
    setPeople(d.people); setChats(d.chats); setThreads(d.threads); setScheduled(d.scheduled);
    closeBk();
  }

  const scrollBottom = () => {
    requestAnimationFrame(() => {
      if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    });
  };

  function showToast(msg: string) {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 1600);
  }

  function openConvo(id: string) {
    setFresh(-1);
    setConvoId(id);
    setChats((cs) => cs.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
    requestAnimationFrame(() => {
      setConvoShown(true);
      setTimeout(scrollBottom, 60);
    });
  }
  function closeConvo() {
    setConvoShown(false);
    setTimeout(() => setConvoId(null), 280);
  }
  function openContact() {
    setContactOpen(true);
    requestAnimationFrame(() => setContactShown(true));
  }
  function openContactFor(id: string) {
    setConvoId(id);
    setContactOpen(true);
    requestAnimationFrame(() => setContactShown(true));
  }
  function closeContact() {
    setContactShown(false);
    setTimeout(() => setContactOpen(false), 280);
  }

  function setStatus(id: string, idx: number, status: MsgStatus) {
    setThreads((t) => {
      const arr = [...(t[id] || [])];
      const m = arr[idx];
      if (m && "s" in m) arr[idx] = { ...m, status };
      return { ...t, [id]: arr };
    });
  }

  function sendMsg() {
    const v = draft.trim();
    if (!v || !convoId) return;
    const id = convoId;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const idx = (threads[id] || []).length;
    setThreads((t) => ({ ...t, [id]: [...(t[id] || []), { s: "out", t: v, m: hhmm, status: "sent" }] }));
    setFresh(idx);
    setDraft("");
    setChats((cs) => {
      const c = cs.find((x) => x.id === id);
      if (!c) return cs;
      const updated: Chat = { ...c, time: hhmm, unread: 0, preview: { tick: true, text: v } };
      return [updated, ...cs.filter((x) => x.id !== id)];
    });
    scrollBottom();
    setTimeout(() => setStatus(id, idx, "delivered"), 600);
    setTimeout(() => { setStatus(id, idx, "read"); setTyping(id); }, 1300);
    setTimeout(() => {
      const reply = REPLIES[Math.floor(Math.random() * REPLIES.length)];
      setTyping(null);
      setThreads((t) => {
        const arr = [...(t[id] || [])];
        setFresh(arr.length);
        return { ...t, [id]: [...arr, { s: "in", t: reply, m: hhmm }] };
      });
      setChats((cs) => cs.map((c) => (c.id === id ? { ...c, preview: { text: reply }, time: hhmm } : c)));
      scrollBottom();
    }, 3000);
  }

  const person = convoId ? people[convoId] : null;

  const TAB_DEFS = [
    { id: "updates" as TabId, label: "Updates", Icon: I.TabUpdates },
    { id: "calls" as TabId, label: "Calls", badge: CALLS.filter((c) => c.type.startsWith("missed")).length, Icon: I.TabCalls },
    { id: "communities" as TabId, label: "Communities", Icon: I.TabCommunities },
    { id: "chats" as TabId, label: "Chats", badge: chats.reduce((a, c) => a + c.unread, 0), Icon: I.TabChats },
    { id: "you" as TabId, label: "You", self: true },
  ];

  function TabBar() {
    return (
      <div className="tabbar">
        {TAB_DEFS.map((t) => {
          const on = t.id === tab;
          return (
            <button key={t.id} className={`tab${on ? " on" : ""}`} onClick={() => setTab(t.id)}>
              {t.self ? (
                <div className="av-tab" style={{ background: SELF_AV }} />
              ) : (
                <div className="ic">
                  {t.id === "chats" ? (
                    <I.TabChats active={on} />
                  ) : (
                    t.Icon && <t.Icon />
                  )}
                  {t.badge ? <span className="tbadge">{t.badge}</span> : null}
                </div>
              )}
              <div>{t.label}</div>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div id="phone">
      <div className="bk-grip" onPointerDown={pressStart} onPointerUp={pressEnd} onPointerLeave={pressEnd} onPointerCancel={pressEnd} />
      <div className="statusbar">
        <span>{clock}</span>
        <span className="right"><span className="sb-ico">●●●●</span><span className="sb-ico">📶</span><span className="sb-ico">🔋</span></span>
      </div>

      {/* CHATS */}
      <section className={scr("chats")}>
        <div className="scroll">
          <div className="tophead">
            <div className="toprow">
              <div className="dots">⋯</div>
              <div className="toprow-actions">
                <div className="circ"><I.Camera size={15} color="#fff" /></div>
                <div className="circ green"><I.Plus size={15} color="#04130a" /></div>
              </div>
            </div>
            <div className="bigtitle">Chats</div>
          </div>
          <div className="search"><I.Search size={17} color="#a3a1a3" /> Ask Meta AI or Search</div>
          <div className="pills">
            <button className="pill on">All</button>
            <button className="pill">Unread <span className="n">3</span></button>
            <button className="pill">Favorites</button>
            <button className="pill">Groups <span className="n">1</span></button>
            <button className="pill add" aria-label="Add list"><svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#fdfcfe" strokeWidth={2.8} strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg></button>
          </div>
          <div>
            {chats.map((c) => {
              const p = people[c.id];
              const pv = c.preview;
              return (
                <button key={c.id} className="row" onClick={() => openConvo(c.id)}>
                  <Avatar bg={p.av} label={p.init} />
                  <div className="mid">
                    <div className="r-top">
                      <div className="r-name">{p.name}</div>
                      <div className={`r-time${c.unread ? " unread" : ""}`}>{c.time}</div>
                    </div>
                    <div className="r-bot">
                      <div className="r-msg">
                        {pv.draft ? <><span className="draft">Draft:</span> {pv.text}</> : <>{pv.tick && <Tick />}{pv.text}</>}
                      </div>
                      {c.unread ? <div className="badge">{c.unread}</div> : null}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <TabBar />
      </section>

      {/* UPDATES */}
      <section className={scr("updates")}>
        <div className="scroll">
          <div className="tophead"><div className="toprow"><div className="dots">⋯</div></div><div className="bigtitle">Updates</div></div>
          <div className="sec-row">
            <div className="t">Status</div>
            <div className="ics"><div className="c"><I.Camera size={18} /></div><div className="c"><I.Pencil /></div></div>
          </div>
          <div className="status-strip">
            <div className="st-card st-add"><div className="st-ring" style={{ background: SELF_AV }} /><div className="st-plus">+</div><div className="lbl">Add status</div></div>
            {chats.slice(0, 3).map((c) => c.id).filter((id) => people[id]).map((id) => (
              <div key={id} className="st-card" style={{ background: people[id].av }}>
                <div className="st-ring" style={{ background: people[id].av }}>{people[id].init}</div>
                <div className="lbl">{people[id].name.split(" ")[0]}</div>
              </div>
            ))}
          </div>
          <div className="ch-h">Channels</div>
          <div>
            {CHANNELS.map((ch) => (
              <div key={ch.name} className="row">
                <div className="avatar" style={{ background: ch.av, border: "2px solid #25d366" }} />
                <div className="mid">
                  <div className="r-top"><div className="r-name">{ch.name}</div><div className="r-time unread">{ch.time}</div></div>
                  <div className="r-bot"><div className="r-msg">{ch.msg}</div><div className="badge">{ch.n}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <TabBar />
      </section>

      {/* CALLS */}
      <section className={scr("calls")}>
        <div className="scroll">
          <div className="tophead"><div className="toprow"><div className="dots">⋯</div></div><div className="bigtitle">Calls</div></div>
          <div className="call-actions">
            <button className="ca"><span className="b"><I.CaPhone /></span>Call</button>
            <button className="ca"><span className="b"><I.CaCalendar /></span>Schedule</button>
            <button className="ca"><span className="b"><I.CaKeypad /></span>Keypad</button>
            <button className="ca"><span className="b"><I.CaHeart /></span>Favorites</button>
          </div>
          <div className="sec-h">Recent</div>
          <div>
            {CALLS.filter((c) => people[c.id]).map((c, i) => {
              const p = people[c.id];
              const missed = c.type.startsWith("missed");
              const isVideo = c.type.endsWith("video");
              const dir = missed ? "in" : "out";
              return (
                <button key={i} className="call-row" onClick={() => showToast((isVideo ? "Video calling " : "Calling ") + p.name + "…")}>
                  <Avatar bg={p.av} label={p.init} />
                  <span className="cb">
                    <span className="ct">
                      <span className={`call-name${missed ? " missed" : ""}`} style={{ display: "block" }}>{p.name}</span>
                      <span className="call-sub">
                        {isVideo ? <I.SubVideo dir={dir} /> : <I.SubPhone dir={dir} />}
                        {missed ? "Missed" : "Outgoing"}
                      </span>
                    </span>
                    <span className="call-time">{c.time}</span>
                    <span className="call-i" role="button" aria-label="Call info" onClick={(e) => { e.stopPropagation(); openContactFor(c.id); }}><I.InfoBtn /></span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <TabBar />
      </section>

      {/* COMMUNITIES */}
      <section className={scr("communities")}>
        <div className="scroll" style={{ display: "flex", flexDirection: "column" }}>
          <div className="tophead">
            <div className="toprow end"><div className="circ green"><I.Plus size={15} color="#04130a" /></div></div>
            <div className="bigtitle">Communities</div>
          </div>
          <div className="comm-body" key={commKey}>
            <CommunityArt />
            <div className="comm-h">Stay connected with a community</div>
            <div className="comm-p">Communities bring members together in topic-based groups. Any community you&apos;re added to will appear here.</div>
            <button className="comm-link" onClick={() => showToast("Example communities")}>
              See example communities
              <svg width={7} height={12} viewBox="0 0 7 12" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M1.2 1.2L5.8 6l-4.6 4.8" /></svg>
            </button>
            <button className="comm-btn" onClick={() => showToast("New community")}>
              <svg width={15} height={15} viewBox="0 0 16 16" fill="none" stroke="#04130a" strokeWidth={2.2} strokeLinecap="round"><path d="M8 1.5v13M1.5 8h13" /></svg>
              New community
            </button>
          </div>
        </div>
        <TabBar />
      </section>

      {/* YOU */}
      <section className={scr("you")}>
        <div className="scroll">
          <div className="tophead"><div className="toprow"><div className="dots">⋯</div><div className="circ"><I.Pencil size={13} color="#fff" /></div></div></div>
          <div className="you-hero">
            <Avatar bg={SELF_AV} cls="av-lg" />
            <div className="nm">Tony <span className="ci-verify"><I.Verified /></span></div>
            <div className="at">@itstonymuc</div>
          </div>
          <div className="you-note">This is a linked device. <a>Learn more</a></div>
          <div className="cards">
            <div className="ilist you">
              <IRow icon={<I.YLists />} title="Lists" />
              <IRow icon={<I.YStar />} title="Starred" />
            </div>
            <div className="ilist you nb">
              <IRow icon={<I.YHistory />} title="Chat history" />
            </div>
            <div className="ifoot">Syncing. Keep 1on1 open on both phones</div>
            <div className="ilist you">
              <IRow icon={<I.YKey />} title="Account" />
              <IRow icon={<I.YLock />} title="Privacy" />
              <IRow icon={<I.YBubble />} title="Chats" />
              <IRow icon={<I.YPalette />} title="Appearance" />
              <IRow icon={<I.YNotif />} title="Notifications" />
              <IRow icon={<I.YArrows />} title="Storage and data" />
            </div>
          </div>
        </div>
        <TabBar />
      </section>

      {/* CONVERSATION */}
      {convoId && person && (
        <section className={`screen active${convoShown ? " show" : ""}`} id="convo">
          <div className="cv-head">
            <button className="back" onClick={closeConvo} aria-label="Back"><I.IosBack /></button>
            <button className="cv-id" onClick={openContact}>
              <Avatar bg={person.av} label={person.init} />
              <div>
                <div className="nm">{person.name.split(" ")[0]}</div>
                <div className={`sub${typing === convoId ? " typing" : ""}`}>{typing === convoId ? "typing…" : "tap for contact info"}</div>
              </div>
            </button>
            <div className="cv-actions">
              <button aria-label="Video call" onClick={() => showToast("Video calling " + person.name + "…")}><I.IosVideo /></button>
              <button aria-label="Voice call" onClick={() => showToast("Calling " + person.name + "…")}><I.IosPhone /></button>
            </div>
          </div>

          <div className="cv-stage" style={{ backgroundImage: WALLPAPER }}>
            <div className="cv-body" ref={bodyRef}>
              <div className="cv-spacer" />
              {(() => {
                const list = threads[convoId] || [];
                return list.map((m, i) => {
                  if ("d" in m) return <div key={i} className="datepill">{m.d}</div>;
                  const prev = list[i - 1];
                  const next = list[i + 1];
                  const firstOfGroup = !prev || "d" in prev || (prev as TextMsg).s !== m.s;
                  const lastOfGroup = !next || "d" in next || (next as TextMsg).s !== m.s;
                  const bubbleColor = m.s === "out" ? "#154d39" : "#262628";
                  const meta = (
                    <span className="meta">
                      {m.m}
                      {m.s === "out" && <I.Checks status={m.status || "read"} />}
                    </span>
                  );
                  return (
                    <div key={i} className={`msgrow ${m.s}${firstOfGroup ? " gap" : ""}${lastOfGroup ? " tail" : ""}`}>
                      <div className={`bubble${m.link ? " haslink" : ""}${i === fresh ? "" : " noanim"}`}>
                        {m.fwd && (
                          <button className="fwd" style={{ top: m.link ? 145 : "50%", transform: m.link ? undefined : "translateY(-50%)" }} aria-label="Forward">
                            <I.IosForward />
                          </button>
                        )}
                        {m.link ? (
                          <>
                            <div className="lc">
                              <div className="lc-img" style={{ backgroundImage: LINK_IMAGES[m.link.img] }} />
                              <div className="lc-b">
                                <div className="lc-t">{m.link.t}</div>
                                <div className="lc-d">{m.link.d}</div>
                                <div className="lc-u"><I.IosChain />{m.link.url}</div>
                              </div>
                            </div>
                            <div className="txt"><RichText text={m.t} meta={meta} /></div>
                          </>
                        ) : (
                          <RichText text={m.t} meta={meta} />
                        )}
                        {lastOfGroup && <TailSvg color={bubbleColor} />}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>

          <div className={`composer${draft.trim() ? " typing" : ""}`}>
            <button className="plus" aria-label="Attach"><I.IosPlus /></button>
            <div className="inputwrap">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") sendMsg(); }}
                autoComplete="off"
                aria-label="Message"
              />
              <div className="ico"><I.IosSticker /></div>
            </div>
            <button className="cam" aria-label="Camera"><I.IosCamera /></button>
            <button className="mic" onClick={sendMsg} aria-label={draft.trim() ? "Send" : "Voice message"}>
              <span className="swap" key={draft.trim() ? "send" : "mic"}>{draft.trim() ? <I.IosSend /> : <I.IosMic />}</span>
            </button>
          </div>
        </section>
      )}

      {/* CONTACT INFO */}
      {contactOpen && person && (
        <section className={`screen active${contactShown ? " show" : ""}`} id="contact">
          <div className="ci-head">
            <button className="back" onClick={closeContact} aria-label="Back"><I.IosBack /></button>
            <div className="ci-title">Contact info</div>
          </div>
          <div className="scroll" style={{ paddingBottom: 30 }}>
            <div className="ci-hero">
              <Avatar bg={person.av} label={person.init} cls="av-lg" />
              <div className="nm">{person.name}</div>
              <div className="ph">{person.phone}</div>
            </div>
            <div className="ci-actions">
              <button className="ci-act" onClick={() => showToast("Calling " + person.name + "…")}><span className="g"><I.ActPhone /></span>Voice</button>
              <button className="ci-act" onClick={() => showToast("Video calling " + person.name + "…")}><span className="g"><I.ActVideo /></span>Video</button>
              <button className="ci-act" onClick={() => showToast("Search in chat")}><span className="g"><I.ActSearch /></span>Search</button>
            </div>
            <div className="cards">
              <div className="ilist">
                <IRow icon={<I.CiMedia />} title="Media, links and docs" value="None" />
                <IRow icon={<I.CiStar />} title="Starred" value="None" />
              </div>
              <div className="ilist">
                <IRow icon={<I.CiBell />} title="Notifications" />
                <IRow icon={<I.CiPalette />} title="Chat theme" />
                <IRow icon={<I.CiSave />} title="Save to Photos" value="Default" />
              </div>
              <div className="ilist">
                <IRow icon={<I.CiTimer />} title="Disappearing messages" value="Off" />
                <IRow
                  icon={<I.CiLockChat />}
                  title="Lock chat"
                  sub="Lock and hide this chat on this device."
                  right={<span role="switch" aria-checked={locked} className={`tgl${locked ? " on" : ""}`} />}
                  onClick={() => setLocked((v) => !v)}
                />
                <IRow icon={<I.CiShield />} title="Restricted chat" value="Off" />
                <IRow icon={<I.CiLock />} title="Encryption" sub="Messages and calls are end-to-end encrypted. Tap to verify." lines={3} />
              </div>
              <div className="ilist">
                <IRow icon={<I.CiPerson />} title="Contact details" />
              </div>
              <div className="ci-sec-label">2 groups in common</div>
              <div className="cardgrp">
                <div className="ci-item green"><div className="l"><I.Plus color="#00a884" /> Create group with {person.name.split(" ")[0]}</div><div className="r"></div></div>
                <div className="ci-item green"><div className="l"><I.AddGroup /> Add to group</div><div className="r"></div></div>
                <div className="ci-item"><div className="l"><div className="avatar av-sm" style={{ background: "linear-gradient(135deg,#7b5cff,#3b2a9c)" }} /> <div>Skiing side quest<div style={{ fontSize: 12.5, color: "var(--text2)" }}>Erfan, Henry, You</div></div></div><div className="r">›</div></div>
              </div>
              <div className="cardgrp">
                <div className="ci-item green"><div className="l">Share contact</div><div className="r"></div></div>
                <div className="ci-item green"><div className="l">Add to Favorites</div><div className="r"></div></div>
                <div className="ci-item red"><div className="l">Clear chat</div><div className="r"></div></div>
              </div>
              <div className="cardgrp">
                <div className="ci-item red"><div className="l">Block {person.name.split(" ")[0]}</div><div className="r"></div></div>
                <div className="ci-item red"><div className="l">Report {person.name.split(" ")[0]}</div><div className="r"></div></div>
              </div>
            </div>
          </div>
        </section>
      )}

      {bkOpen && (
        <Backstage
          show={bkShown}
          people={people}
          chats={chats}
          scheduled={scheduled}
          notif={notif}
          onEnableNotif={enableNotif}
          onAddContact={addContact}
          onRenameContact={renameContact}
          onRemoveContact={removeContact}
          onSchedule={schedule}
          onUnschedule={unschedule}
          onReset={resetAll}
          onClose={closeBk}
        />
      )}

      <div className={`toast${toast ? " show" : ""}`}>{toast}</div>
    </div>
  );
}
