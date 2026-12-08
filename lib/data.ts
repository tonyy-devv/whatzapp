export function grad(a: string, b: string) {
  return `linear-gradient(135deg,${a},${b})`;
}

export type Person = { name: string; phone: string; av: string; init: string };

/* contacts — usernames + generated gradient avatars (no real photos) */
export const PEOPLE: Record<string, Person> = {
  leo: { name: "Leo Brenner", phone: "+49 1511 222 8840", av: grad("#34d399", "#0f766e"), init: "LB" },
  mara: { name: "Mara Vance", phone: "+49 1577 640 1193", av: grad("#f472b6", "#9d2c7a"), init: "MV" },
  kai: { name: "Kai Osei", phone: "+43 681 904 2217", av: grad("#fb923c", "#b45309"), init: "KO" },
  nora: { name: "Nora Lind", phone: "+49 160 338 7705", av: grad("#60a5fa", "#1e40af"), init: "NL" },
};

export const SELF_AV = grad("#9ca3af", "#4b5563");

export type ChatPreview = { tick?: boolean; draft?: boolean; text: string };
export type Chat = { id: string; time: string; unread: number; preview: ChatPreview };

/* chat list — only a few people for now */
export const INITIAL_CHATS: Chat[] = [
  { id: "leo", time: "15:21", unread: 0, preview: { tick: true, text: "Connection on Sat. 05.12.2026 • from München Hbf, platform 5-10, departs…" } },
  { id: "mara", time: "15:18", unread: 2, preview: { text: "haha ok ok see you then 😄" } },
  { id: "kai", time: "Wed", unread: 0, preview: { text: 'You reacted 👍 to "sent the edit over"' } },
  { id: "nora", time: "Tue", unread: 1, preview: { draft: true, text: "sounds good, let me check" } },
];

export type LinkCard = { img: string; t: string; d: string; url: string };
export type MsgStatus = "sent" | "delivered" | "read";
export type DateMsg = { d: string };
export type TextMsg = {
  s: "in" | "out";
  t: string;
  m: string;
  link?: LinkCard;
  fwd?: boolean;
  status?: MsgStatus;
};
export type Msg = DateMsg | TextMsg;

export const INITIAL_THREADS: Record<string, Msg[]> = {
  leo: [
    { d: "Yesterday" },
    { s: "in", t: "you still coming up this weekend?", m: "17:39" },
    { s: "in", t: "lift tickets are cheaper online btw", m: "17:41" },
    { s: "out", t: "yeah 100%, booking the train now", m: "17:52", status: "read" },
    { d: "Today" },
    {
      s: "out",
      fwd: true,
      status: "delivered",
      link: {
        img: "train",
        t: "Booking",
        d: "Deutsche Bahn: your mobility portal for train travel. Timetables, train tickets, online tickets, regional passes, cheap fares and more…",
        url: "bahn.de",
      },
      t: "Connection on Sat. 05.12.2026\n• from München Hbf, platform 5-10, departs 05:46 from platform 12\n• to Söll (A) Dorf, arrives 07:57 by bus 866\nView connection: https://www.bahn.de/booking/start?vbid=4c1e9a72-58d0-4b1f-9f3e-2a7d61c0b845",
      m: "15:21",
    },
  ],
  mara: [
    { d: "Today" },
    { s: "in", t: "are we still on for dinner friday?", m: "15:10" },
    { s: "out", t: "yes! book the thai place?", m: "15:12", status: "read" },
    { s: "in", t: "on it. 8pm work?", m: "15:16" },
    { s: "out", t: "perfect", m: "15:17", status: "read" },
    { s: "in", t: "haha ok ok see you then 😄", m: "15:18" },
  ],
  kai: [
    { d: "Wednesday" },
    { s: "in", t: "sent the edit over, check your mail", m: "11:02" },
    { s: "out", t: "got it, looks clean 🔥", m: "11:40", status: "read" },
    { s: "in", t: "🙏", m: "11:41" },
  ],
  nora: [
    { d: "Tuesday" },
    { s: "in", t: "can you review the deck before the call?", m: "09:15" },
    { s: "out", t: "sure, send it whenever", m: "09:20", status: "read" },
  ],
};

export type Call = { id: string; type: "missed" | "missed-video" | "outgoing" | "outgoing-video"; time: string };

/* calls — a few missed ones */
export const CALLS: Call[] = [
  { id: "mara", type: "missed-video", time: "15:30" },
  { id: "leo", type: "missed", time: "Today" },
  { id: "kai", type: "outgoing-video", time: "Wednesday" },
  { id: "nora", type: "missed", time: "Tuesday" },
];

export type Channel = { name: string; av: string; msg: string; time: string; n: number };

export const CHANNELS: Channel[] = [
  { name: "1%", av: grad("#ef4444", "#7f1d1d"), msg: "📷 ❤️", time: "14:49", n: 8 },
  { name: "Trailhead News", av: grad("#2563eb", "#1e3a8a"), msg: "⚡ New alpine conditions report is out…", time: "10:00", n: 13 },
  { name: "Gear Drops", av: grad("#f59e0b", "#78350f"), msg: "📷 ⚠️ Restock: the carbon poles are back", time: "08:33", n: 4 },
];

export const REPLIES = ["👍", "haha yeah", "ok cool", "sounds good", "on my way", "nice!"];
