import React, { useState } from "react";
import type { Person, Chat } from "@/lib/data";
import type { Scheduled } from "@/lib/store";
import { fmtClock } from "@/lib/store";

type Props = {
  show: boolean;
  people: Record<string, Person>;
  chats: Chat[];
  scheduled: Scheduled[];
  notif: NotificationPermission | "unsupported";
  onEnableNotif: () => void;
  onAddContact: (name: string) => string;
  onRenameContact: (id: string, name: string) => void;
  onRemoveContact: (id: string) => void;
  onSchedule: (contactId: string, text: string, hhmm: string) => void;
  onUnschedule: (id: string) => void;
  onReset: () => void;
  onClose: () => void;
};

function nowPlus(min: number) {
  const d = new Date(Date.now() + min * 60000);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function Backstage(p: Props) {
  const ids = p.chats.map((c) => c.id).filter((id) => p.people[id]);
  const [newName, setNewName] = useState("");
  const [toId, setToId] = useState<string>(ids[0] ?? "");
  const [text, setText] = useState("");
  const [time, setTime] = useState(nowPlus(1));

  const target = p.people[toId] ? toId : ids[0] ?? "";

  const notifLabel =
    p.notif === "granted" ? "On" :
    p.notif === "denied" ? "Blocked in browser" :
    p.notif === "unsupported" ? "Not supported here" : "Off";

  return (
    <div className={`bk${p.show ? " show" : ""}`}>
      <div className="bk-head">
        <div className="bk-title">Backstage</div>
        <button className="bk-x" onClick={p.onClose} aria-label="Close backstage">✕</button>
      </div>
      <div className="bk-scroll">
        <p className="bk-hint">Director mode — set up contacts and script incoming messages. Only you see this.</p>

        {/* notifications */}
        <div className="bk-card">
          <div className="bk-row between">
            <div>
              <div className="bk-lbl">Push notifications</div>
              <div className="bk-sub">Status: {notifLabel}</div>
            </div>
            {p.notif !== "granted" && p.notif !== "unsupported" && (
              <button className="bk-btn sm" onClick={p.onEnableNotif}>Enable</button>
            )}
          </div>
        </div>

        {/* contacts */}
        <div className="bk-sec">Contacts</div>
        <div className="bk-card">
          {ids.length === 0 && <div className="bk-empty">No contacts yet.</div>}
          {ids.map((id) => (
            <div className="bk-contact" key={id}>
              <span className="bk-av" style={{ background: p.people[id].av }}>{p.people[id].init}</span>
              <input
                className="bk-input flat"
                value={p.people[id].name}
                onChange={(e) => p.onRenameContact(id, e.target.value)}
              />
              <button className="bk-del" onClick={() => p.onRemoveContact(id)} aria-label="Remove contact">✕</button>
            </div>
          ))}
          <div className="bk-addrow">
            <input
              className="bk-input"
              placeholder="New contact name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && newName.trim()) { const id = p.onAddContact(newName.trim()); setToId(id); setNewName(""); } }}
            />
            <button
              className="bk-btn"
              onClick={() => { if (newName.trim()) { const id = p.onAddContact(newName.trim()); setToId(id); setNewName(""); } }}
            >Add</button>
          </div>
        </div>

        {/* schedule */}
        <div className="bk-sec">Script a message</div>
        <div className="bk-card">
          <label className="bk-lbl">From</label>
          <select className="bk-select" value={target} onChange={(e) => setToId(e.target.value)}>
            {ids.map((id) => <option key={id} value={id}>{p.people[id].name}</option>)}
          </select>

          <label className="bk-lbl">Message</label>
          <textarea
            className="bk-area"
            rows={3}
            placeholder="Hello, how are you? Long time no see"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <label className="bk-lbl">Arrives at</label>
          <div className="bk-timerow">
            <input className="bk-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            <button className="bk-chip" onClick={() => setTime(nowPlus(1))}>+1 min</button>
            <button className="bk-chip" onClick={() => setTime(nowPlus(5))}>+5 min</button>
          </div>

          <button
            className="bk-btn wide"
            disabled={!target || !text.trim()}
            onClick={() => { p.onSchedule(target, text.trim(), time); setText(""); setTime(nowPlus(1)); }}
          >Schedule message</button>
        </div>

        {/* queue */}
        {p.scheduled.filter((s) => !s.delivered).length > 0 && (
          <>
            <div className="bk-sec">Scheduled</div>
            <div className="bk-card">
              {p.scheduled.filter((s) => !s.delivered).sort((a, b) => a.at - b.at).map((s) => (
                <div className="bk-sched" key={s.id}>
                  <span className="bk-when">{fmtClock(s.at)}</span>
                  <span className="bk-schedbody">
                    <b>{p.people[s.contactId]?.name ?? "—"}</b>
                    <span className="bk-schedtext">{s.text}</span>
                  </span>
                  <button className="bk-del" onClick={() => p.onUnschedule(s.id)} aria-label="Cancel">✕</button>
                </div>
              ))}
            </div>
          </>
        )}

        <button className="bk-reset" onClick={p.onReset}>Reset app data</button>
      </div>
    </div>
  );
}
