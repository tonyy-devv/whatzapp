import React from "react";

type P = { size?: number; color?: string; className?: string };
const S = "#e9edef";

export const Camera = ({ size = 20, color = S }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
);

export const Plus = ({ size = 22, color = "#042" }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Pencil = ({ size = 17, color = S }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
  </svg>
);

export const Search = ({ size = 18, color = "#8696a0" }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round">
    <circle cx="10.5" cy="10.5" r="7" />
    <path d="M20.5 20.5l-4.8-4.8" />
  </svg>
);

export const Video = ({ size = 24, color = S }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
    <path d="M23 7l-7 5 7 5V7z" />
    <rect x="1" y="5" width="15" height="14" rx="2" />
  </svg>
);

export const PhoneIcon = ({ size = 22, color = S }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const Back = ({ color = S }: P) => (
  <svg width={13} height={22} viewBox="0 0 13 22" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round">
    <path d="M11 2L3 11l8 9" />
  </svg>
);

export const Sticker = ({ color = "#8696a0" }: P) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <circle cx="9" cy="9" r="1" />
    <circle cx="15" cy="9" r="1" />
  </svg>
);

export const Star = ({ size = 20, color = S }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
    <path d="M12 3l2.5 6 6.5.4-5 4.3 1.7 6.3L12 17l-5.7 3 1.7-6.3-5-4.3 6.5-.4z" />
  </svg>
);

export const Schedule = ({ color = S }: P) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

export const Keypad = ({ color = S }: P) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
    {[5, 12, 19].map((y) =>
      [5, 12, 19].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" />)
    )}
  </svg>
);

export const Heart = ({ color = S }: P) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
    <path d="M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 5a5 5 0 0 1 9.5 7c-2.5 4.5-9.5 9-9.5 9z" />
  </svg>
);

export const ArrowOut = () => (
  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#8d97a0" strokeWidth={2.4}>
    <path d="M7 17L17 7M17 7H8M17 7v9" />
  </svg>
);

export const ArrowMissed = () => (
  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#f15c6d" strokeWidth={2.4}>
    <path d="M17 7L7 17M7 17h9M7 17V8" />
  </svg>
);

export const Account = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={S} strokeWidth={2}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
  </svg>
);

export const Lock = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={S} strokeWidth={2}>
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
);

export const ChatBubble = ({ size = 20, color = S }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

export const Clock = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={S} strokeWidth={2}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const Bell = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={S} strokeWidth={2}>
    <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </svg>
);

export const ListIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={S} strokeWidth={2}>
    <path d="M4 6h16M4 12h16M4 18h10" />
  </svg>
);

export const Verified = ({ size = 18 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#00a884">
    <path d="M12 2l2.4 1.8 3-.2 1 2.8 2.6 1.5-.6 2.9 1.6 2.5-2 2.1.1 3-2.9.9-1.5 2.6-2.9-.7L12 22l-2.4-1.8-3 .7-1.5-2.6-2.9-.9.1-3-2-2.1 1.6-2.5-.6-2.9L1.6 6.4l1-2.8 3 .2z" />
    <path d="M8.5 12.5l2.3 2.3 4.7-4.8" stroke="#000" strokeWidth={1.6} fill="none" />
  </svg>
);

export const AddGroup = ({ color = "#00a884" }: P) => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20a6 6 0 0 1 12 0" />
    <path d="M18 8v6M15 11h6" />
  </svg>
);

export const CommunityEmpty = () => (
  <svg width={64} height={64} viewBox="0 0 24 24" fill="none" stroke="#5ff2a8" strokeWidth={1.5}>
    <rect x="3" y="3" width="8" height="8" rx="2" />
    <circle cx="17.5" cy="7" r="4" />
    <rect x="3" y="14" width="8" height="7" rx="2" />
    <path d="M14 15h7M14 19h7" />
  </svg>
);

export const Mic = () => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#042" strokeWidth={1.9}>
    <rect x="9" y="2" width="6" height="12" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);

export const SendArrow = () => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="#042" stroke="#042">
    <path d="M3 12l18-9-9 18-2-7-7-2z" />
  </svg>
);

/* ---------------------------------------------------------------
   Tab bar icons — rebuilt from the reference screenshots:
   Updates     = broken speech-bubble ring + inner circle + green dot
   Calls       = classic handset outline
   Communities = taller center head, dome body with flat base, side arcs
   Chats       = two round overlapping bubbles (filled when active)
---------------------------------------------------------------- */
const TAB_BG = "#121214";

export const TabUpdates = ({ color = "currentColor", dot = true }: P & { dot?: boolean }) => (
  <svg width={27} height={27} viewBox="2 2.2 20.6 20.6" fill="none" stroke={color} strokeWidth={1.55} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.85 8.19A9 9 0 0 0 5.11 17.79L3.9 21.1Q6.6 20.9 9.67 20.69A9 9 0 0 0 15.8 20.16" />
    <path d="M5.98 5.31A9 9 0 0 1 16.5 4.21" />
    <path d="M20.16 8.19A9 9 0 0 1 19.79 16.5" />
    <circle cx="12" cy="12" r="5.3" />
    {dot && <circle cx="18.6" cy="5.6" r="2.15" fill="#25d366" stroke="none" />}
  </svg>
);

export const TabCalls = ({ color = "currentColor" }: P) => (
  <svg width={24} height={24} viewBox="1.3 1.3 21.5 21.5" fill="none" stroke={color} strokeWidth={1.55} strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const TabCommunities = ({ color = "currentColor" }: P) => (
  <svg width={33} height={26} viewBox="1.8 2.8 20.4 16.2" fill="none" stroke={color} strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="6.2" rx="2.3" ry="2.7" />
    <circle cx="5.7" cy="8.4" r="1.85" />
    <circle cx="18.3" cy="8.4" r="1.85" />
    <path d="M6.9 18.3A5.1 5.1 0 0 1 17.1 18.3Z" />
    <path d="M7.2 12.9C4.5 12.9 2.6 14.4 2.6 16.5H4.1" />
    <path d="M16.8 12.9C19.5 12.9 21.4 14.4 21.4 16.5H19.9" />
  </svg>
);

const CH_FRONT = "M9.74 19.49A8.4 7.2 0 1 0 6.03 18.07L5 21.9Q7 21.1 9.74 19.49Z";
const CH_BACK = "M21.7 17.06A7 6.3 0 1 0 19.42 17.81Q21.5 19.9 23.4 20.7Z";

export const TabChats = ({ color = "currentColor", active = false }: P & { active?: boolean }) =>
  active ? (
    <svg width={32} height={25} viewBox="2.4 4.2 24.2 18.6">
      <g transform="translate(0.6 0)">
        <path d={CH_BACK} fill="#fff" />
        <path d={CH_FRONT} fill="#fff" stroke={TAB_BG} strokeWidth={1.7} strokeLinejoin="round" />
      </g>
    </svg>
  ) : (
    <svg width={32} height={25} viewBox="2.4 4.2 24.2 18.6" fill={TAB_BG} stroke={color} strokeWidth={1.5} strokeLinejoin="round">
      <g transform="translate(0.6 0)">
        <path d={CH_BACK} />
        <path d={CH_FRONT} />
      </g>
    </svg>
  );

/* ---------------------------------------------------------------
   Conversation screen — iOS (SF Symbols-style) icons
---------------------------------------------------------------- */
export const IosBack = () => (
  <svg width={13} height={22} viewBox="0 0 13 22" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 1.8L2.2 11l8.8 9.2" />
  </svg>
);

export const IosVideo = () => (
  <svg width={28} height={20} viewBox="0 0 28 20" fill="none" stroke="#fff" strokeWidth={1.35} strokeLinejoin="round">
    <rect x="1" y="2" width="18" height="16" rx="4.2" />
    <path d="M19.2 8.2l6.4-4.1c.6-.4 1.4 0 1.4.8v10.2c0 .8-.8 1.2-1.4.8l-6.4-4.1z" />
  </svg>
);

export const IosPhone = () => (
  <svg width={24} height={24} viewBox="1.3 1.3 21.5 21.5" fill="none" stroke="#fff" strokeWidth={1.22} strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

export const IosPlus = () => (
  <svg width={20} height={20} viewBox="0 0 22 22" fill="none" stroke="#fff" strokeWidth={1.55} strokeLinecap="round">
    <path d="M11 1.5v19M1.5 11h19" />
  </svg>
);

export const IosCamera = () => (
  <svg width={23.5} height={19} viewBox="0 0 27 22" fill="none" stroke="#fff" strokeWidth={1.5} strokeLinejoin="round">
    <path d="M3.6 5.4h3.9l1.9-2.8h8.2l1.9 2.8h3.9a2.6 2.6 0 0 1 2.6 2.6v10a2.6 2.6 0 0 1-2.6 2.6H3.6A2.6 2.6 0 0 1 1 18V8a2.6 2.6 0 0 1 2.6-2.6z" />
    <circle cx="13.5" cy="12.6" r="4.4" />
    <circle cx="21.4" cy="9" r="1.05" fill="#fff" stroke="none" />
  </svg>
);

export const IosSticker = () => (
  <svg width={20.5} height={20.5} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.55} strokeLinejoin="round" strokeLinecap="round">
    <path d="M21.5 13.4V7.5a5 5 0 0 0-5-5h-9a5 5 0 0 0-5 5v9a5 5 0 0 0 5 5h5.9" />
    <path d="M21.5 13.4l-8.1 8.1" />
    <path d="M21.5 13.4h-3.6a4.5 4.5 0 0 0-4.5 4.5v3.6" />
  </svg>
);

export const IosMic = () => (
  <svg width={14} height={20} viewBox="0 0 16 23" fill="none" stroke="#07110b" strokeWidth={2.1} strokeLinecap="round">
    <rect x="4.6" y="1" width="6.8" height="13" rx="3.4" fill="#07110b" />
    <path d="M1.4 10.6a6.6 6.6 0 0 0 13.2 0M8 17.4v4.3" />
  </svg>
);

export const IosSend = () => (
  <svg width={17} height={17} viewBox="0 0 24 24" fill="#07110b">
    <path d="M3.4 20.4l17.4-7.5c.9-.4.9-1.5 0-1.9L3.4 3.6c-.7-.3-1.5.3-1.3 1.1L3.6 10.6 13 12l-9.4 1.4-1.5 5.9c-.2.8.6 1.4 1.3 1.1z" />
  </svg>
);

export const IosForward = () => (
  <svg width={20} height={17} viewBox="0 0 24 20" fill="#e6e4e7">
    <path d="M14.2 1.2c-.6-.5-1.5-.1-1.5.7v3.9C5.8 6.4 1.6 10.7 1 18.1c-.1.7.8 1 1.2.4 2.3-3.5 5.6-5.2 10.5-5.4v3.8c0 .8.9 1.2 1.5.7l8.5-7.4c.5-.4.5-1.1 0-1.5z" />
  </svg>
);

export const IosChain = () => (
  <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="#ccdcd7" strokeWidth={2} strokeLinecap="round">
    <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6" />
    <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" />
  </svg>
);

export const Checks = ({ status }: { status: "sent" | "delivered" | "read" }) => {
  const c = status === "read" ? "#53bdeb" : "rgba(214,236,226,.62)";
  if (status === "sent")
    return (
      <svg className="chk" width={12} height={10} viewBox="0 0 12 10" fill="none" stroke={c} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 5.3l3.1 3.1L11 1.4" />
      </svg>
    );
  return (
    <svg className="chk" width={17} height={10} viewBox="0 0 17 10" fill="none" stroke={c} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 5.3l3.1 3.1L11 1.4" />
      <path d="M7.2 7.6l.9.8L15 1.4" />
    </svg>
  );
};

/* ---------------------------------------------------------------
   Contact info — row icons (SF Symbols-style, white, ~1.6pt)
---------------------------------------------------------------- */
const CI = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: 1.78, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const CiMedia = () => (
  <svg {...CI} width={25} height={25}>
    <rect x="2" y="4" width="20" height="16" rx="2.6" />
    <path d="M3.6 18.4l5.4-5.6 3.6 3.6 2.6-2.6 5.2 4.6z" fill="#fff" stroke="none" />
    <circle cx="16.4" cy="8.6" r="1.7" fill="#fff" stroke="none" />
  </svg>
);
export const CiStar = () => (
  <svg {...CI}>
    <path d="M12 2.8l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.85l-5.5 2.9 1.05-6.12L3.1 9.3l6.15-.9z" />
  </svg>
);
export const CiBell = () => (
  <svg {...CI}>
    <path d="M12 3.2a6 6 0 0 1 6 6v4.6l1.7 2.6a.6.6 0 0 1-.5.9H4.8a.6.6 0 0 1-.5-.9L6 13.8V9.2a6 6 0 0 1 6-6z" />
    <path d="M9.8 20a2.3 2.3 0 0 0 4.4 0" />
  </svg>
);
export const CiPalette = () => (
  <svg {...CI} width={25} height={25}>
    <path d="M12 3c5.2 0 9.5 3.4 9.5 7.6 0 2.5-2 4.4-4.5 4.4h-1.6c-1 0-1.8.8-1.8 1.8 0 .5.2.9.5 1.3.3.4.5.8.5 1.3 0 1-.7 1.6-1.6 1.6H12A9 9 0 0 1 12 3z" />
    <circle cx="7" cy="11.2" r="1.5" /><circle cx="9.6" cy="7.4" r="1.5" /><circle cx="14.4" cy="7.4" r="1.5" /><circle cx="7.9" cy="15.4" r="1.5" />
  </svg>
);
export const CiSave = () => (
  <svg {...CI}>
    <path d="M8.5 8.6H6.6A2 2 0 0 0 4.6 10.6v8.6a2 2 0 0 0 2 2h10.8a2 2 0 0 0 2-2v-8.6a2 2 0 0 0-2-2h-1.9" />
    <path d="M12 2.8v12M8.4 11.4L12 15l3.6-3.6" />
  </svg>
);
export const CiTimer = () => (
  <svg {...CI} width={25} height={25}>
    <path d="M12 3A9 9 0 1 0 21 12" />
    <circle cx="16.5" cy="4.2" r="1" fill="#fff" stroke="none" />
    <circle cx="19.8" cy="7.5" r="1" fill="#fff" stroke="none" />
    <path d="M12 12l3.6-3.6" />
    <circle cx="12" cy="12" r="1.15" fill="#fff" stroke="none" />
  </svg>
);
export const CiLockChat = () => (
  <svg {...CI}>
    <path d="M8.2 9.6V7.2a3.8 3.8 0 0 1 7.6 0v2.4" />
    <path d="M5.4 9.6h13.2a2 2 0 0 1 2 2v6.2a2 2 0 0 1-2 2h-5.2l-3.2 2.6v-2.6H5.4a2 2 0 0 1-2-2v-6.2a2 2 0 0 1 2-2z" />
    <path d="M7.6 13.6h8.8M7.6 16.6h5.6" />
  </svg>
);
export const CiShield = () => (
  <svg {...CI}>
    <path d="M12 2.6l7.6 3v5.8c0 5-3.2 8.6-7.6 10.3-4.4-1.7-7.6-5.3-7.6-10.3V5.6z" />
    <path d="M12 2.6L4.4 5.6v5.6H12z" fill="#fff" />
    <path d="M12 11.2h7.6c-.1 4.9-3.3 8.4-7.6 10.1z" fill="#fff" />
  </svg>
);
export const CiLock = () => (
  <svg {...CI}>
    <rect x="5.2" y="10.4" width="13.6" height="10.8" rx="2.6" />
    <path d="M8.2 10.4V7.6a3.8 3.8 0 0 1 7.6 0v2.8" />
  </svg>
);
export const CiPerson = () => (
  <svg {...CI} width={25} height={25}>
    <circle cx="12" cy="12" r="9.4" />
    <circle cx="12" cy="9.6" r="3.3" />
    <path d="M5.9 18.6a7.6 7.6 0 0 1 12.2 0" />
  </svg>
);
export const Chevron = () => (
  <svg width={8} height={14} viewBox="0 0 8 14" fill="none" stroke="#58585c" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M1.5 1.5L6.5 7l-5 5.5" />
  </svg>
);

/* Contact info — call action tiles (green outline) */
const ACT_GREEN = "#3ebd76";
export const ActPhone = () => (
  <svg width={23} height={23} viewBox="1.3 1.3 21.5 21.5" fill="none" stroke={ACT_GREEN} strokeWidth={1.7} strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);
export const ActVideo = () => (
  <svg width={28} height={20} viewBox="0 0 28 20" fill="none" stroke={ACT_GREEN} strokeWidth={1.75} strokeLinejoin="round">
    <rect x="1" y="2" width="18" height="16" rx="4.2" />
    <path d="M19.2 8.2l6.4-4.1c.6-.4 1.4 0 1.4.8v10.2c0 .8-.8 1.2-1.4.8l-6.4-4.1z" />
  </svg>
);
export const ActSearch = () => (
  <svg width={23} height={23} viewBox="0 0 24 24" fill="none" stroke={ACT_GREEN} strokeWidth={1.85} strokeLinecap="round">
    <circle cx="10" cy="10" r="7.2" />
    <path d="M15.3 15.3l6 6" />
  </svg>
);

/* ---------------------------------------------------------------
   Calls tab — action circles, row sub-icons, info button
---------------------------------------------------------------- */
const W = "#fff";
export const CaPhone = () => (
  <svg width={20} height={20} viewBox="1.3 1.3 21.5 21.5" fill="none" stroke={W} strokeWidth={1.7} strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);
export const CaCalendar = () => (
  <svg width={21} height={19} viewBox="0 0 21 19" fill="none">
    <rect x="1" y="1" width="19" height="17" rx="3.2" stroke={W} strokeWidth={1.7} />
    <path d="M1.85 4.2A3.2 3.2 0 0 1 4.2 1.85h12.6a3.2 3.2 0 0 1 2.35 2.35V6H1.85z" fill={W} />
    {[0, 1, 2, 3].map((c) => [0, 1, 2].map((r) => (
      <circle key={`${c}${r}`} cx={5.6 + c * 3.3} cy={9.1 + r * 2.9} r={0.95} fill={W} />
    )))}
  </svg>
);
export const CaKeypad = () => (
  <svg width={21} height={21} viewBox="0 0 21 21" fill="none" stroke={W} strokeWidth={1.45}>
    {[0, 1, 2].map((c) => [0, 1, 2].map((r) => (
      <circle key={`${c}${r}`} cx={3.6 + c * 6.9} cy={3.6 + r * 6.9} r={2.55} />
    )))}
  </svg>
);
export const CaHeart = () => (
  <svg width={21} height={19} viewBox="0 0 24 22" fill="none" stroke={W} strokeWidth={1.85} strokeLinejoin="round">
    <path d="M12 20.3C5.6 16 2 12.3 2 7.8 2 4.6 4.5 2.2 7.5 2.2c1.9 0 3.5 1 4.5 2.5 1-1.5 2.6-2.5 4.5-2.5 3 0 5.5 2.4 5.5 5.6 0 4.5-3.6 8.2-10 12.5z" />
  </svg>
);

const SUB = "#9d9d9d";
/* handset with a direction arrow — dir "out" = ↗, "in" = ↙ */
export const SubPhone = ({ dir, color = SUB }: { dir: "out" | "in"; color?: string }) => (
  <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
    <path transform="translate(0 2.6) scale(.86)" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    {dir === "out" ? <path d="M15.2 1.6h7.2v7.2M22.4 1.6l-7.6 7.6" /> : <path d="M22.4 1.6l-7.6 7.6M14.8 2.4v6.8h6.8" />}
  </svg>
);
/* filled camera body with a cut-out arrow + lens */
export const SubVideo = ({ dir, color = SUB, bg = "#0d0a0d" }: { dir: "out" | "in"; color?: string; bg?: string }) => (
  <svg width={18} height={12} viewBox="0 0 18 12">
    <rect x="0" y="0.5" width="12" height="11" rx="2.6" fill={color} />
    <path d="M12.8 4.6l4.2-2.6v8l-4.2-2.6z" fill={color} />
    {dir === "out"
      ? <path d="M3.6 8.4l4.6-4.6M4.6 3.6h3.8v3.8" stroke={bg} strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M8.4 3.6L3.8 8.2M3.6 4.4v3.9h3.9" stroke={bg} strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
  </svg>
);
export const InfoBtn = () => (
  <svg width={23} height={23} viewBox="0 0 23 23" fill="none">
    <circle cx="11.5" cy="11.5" r="10.4" stroke={W} strokeWidth={1.75} />
    <circle cx="11.5" cy="6.6" r="1.35" fill={W} />
    <path d="M9.4 10h2.9v6.6M9.3 16.7h4.6" stroke={W} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ---------------------------------------------------------------
   You tab — settings row icons (sized from the reference, ~1.65pt)
---------------------------------------------------------------- */
const YS = { fill: "none", stroke: "#fff", strokeWidth: 1.65, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const YLists = () => (
  <svg width={18} height={19} viewBox="0 0 18 19" {...YS}>
    <path d="M5 1.2h8M3.2 3.6h11.6" />
    <rect x="1" y="6" width="16" height="12.2" rx="2.8" />
    <circle cx="9" cy="10.6" r="2.2" />
    <path d="M5.2 16.4a4 4 0 0 1 7.6 0" />
  </svg>
);
export const YStar = () => (
  <svg width={19} height={19} viewBox="2.4 2.2 19.2 19" {...YS} strokeWidth={1.75}>
    <path d="M12 2.8l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.85l-5.5 2.9 1.05-6.12L3.1 9.3l6.15-.9z" />
  </svg>
);
export const YHistory = () => (
  <svg width={19} height={19} viewBox="2 1.4 20.6 21.2" {...YS} strokeWidth={1.85}>
    <path d="M6.2 17.8A8.2 8.2 0 0 1 14.12 4.08" />
    <path d="M17.8 6.2A8.2 8.2 0 0 1 9.88 19.92" />
    <path d="M17 4.86L13.55 6.21 14.69 1.95z" fill="#fff" />
    <path d="M7.08 19.17L10.45 17.79 9.31 22.05z" fill="#fff" />
  </svg>
);
export const YKey = () => (
  <svg width={12} height={22} viewBox="0 0 12 22" {...YS}>
    <circle cx="6" cy="5.2" r="4.3" />
    <circle cx="6" cy="4.1" r=".95" fill="#fff" stroke="none" />
    <path d="M6 9.5v10.8l-1.5 1.1M6 13.8h2.4M6 16.8h1.9" />
  </svg>
);
export const YLock = () => (
  <svg width={12} height={17} viewBox="0 0 14 20" {...YS} strokeWidth={1.85}>
    <rect x="1" y="8.4" width="12" height="10.6" rx="2.6" />
    <path d="M3.6 8.4V5.8a3.4 3.4 0 0 1 6.8 0v2.6" />
  </svg>
);
export const YBubble = () => (
  <svg width={21} height={19} viewBox="1.6 1.6 21 19.2" {...YS} strokeWidth={1.7}>
    <path d="M12 2.5c5.2 0 9.4 3.4 9.4 7.7s-4.2 7.7-9.4 7.7c-1.2 0-2.3-.2-3.3-.5l-4.6 2.2 1.2-3.6C3.6 14.6 2.6 12.5 2.6 10.2 2.6 5.9 6.8 2.5 12 2.5z" />
  </svg>
);
export const YPalette = () => (
  <svg width={20} height={17} viewBox="2.2 2.4 19.8 17" {...YS} strokeWidth={1.7}>
    <path d="M12 3c5.2 0 9.5 3 9.5 6.8 0 2.3-2 4-4.5 4h-1.6c-1 0-1.8.8-1.8 1.7 0 .4.2.8.5 1.2.3.4.5.7.5 1.2 0 .9-.7 1.4-1.6 1.4H12C6.8 19.3 2.6 15.6 2.6 11.1S6.8 3 12 3z" />
    <circle cx="7.1" cy="10.4" r="1.4" /><circle cx="9.8" cy="6.9" r="1.4" /><circle cx="14.3" cy="6.9" r="1.4" /><circle cx="8.4" cy="14.4" r="1.4" />
  </svg>
);
export const YNotif = () => (
  <svg width={18} height={18} viewBox="1.6 1.2 18 18" {...YS} strokeWidth={1.75}>
    <path d="M11 2.8H5.4A2.6 2.6 0 0 0 2.8 5.4v10A2.6 2.6 0 0 0 5.4 18h10a2.6 2.6 0 0 0 2.6-2.6V9.8" />
    <circle cx="16.2" cy="4.6" r="2.5" fill="#fff" stroke="none" />
  </svg>
);
export const YArrows = () => (
  <svg width={20} height={16} viewBox="0 0 22 18" {...YS} strokeWidth={1.75}>
    <path d="M6 16.6V1.6M1.9 5.7L6 1.6l4.1 4.1" />
    <path d="M16 1.4v15M11.9 12.3l4.1 4.1 4.1-4.1" />
  </svg>
);
