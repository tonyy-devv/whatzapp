/* Visual assets
   - WALLPAPER: chat background image supplied by the project owner (public/chat-wallpaper.webp)
   - LINK_IMAGES: illustrations used in link-preview cards                                      */

/* Chat background — image in /public (shown full-bleed behind every conversation) */
export const WALLPAPER = 'url("/chat-wallpaper.webp")';

const TRAIN_ART = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc7ea"/><stop offset="1" stop-color="#dfeef7"/></linearGradient>
  <linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3402f"/><stop offset="1" stop-color="#c41d17"/></linearGradient>
  <linearGradient id="wht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d4d8dc"/></linearGradient>
</defs>
<rect width="400" height="210" fill="url(#sky)"/>
<path d="M0 120L60 62l38 30 52-52 60 58 42-36 58 44 40-30 50 44v60H0z" fill="#8aa1b5"/>
<path d="M60 62l-16 16 10 2 10-8 8 6zM150 40l-20 20 12 0 8-8 10 6zM252 70l-14 12 9 0 7-5 6 3z" fill="#f4f8fb"/>
<rect y="150" width="400" height="60" fill="#6b6f74"/>
<rect y="176" width="400" height="5" fill="#3d3f43"/><rect y="192" width="400" height="5" fill="#3d3f43"/>
<path d="M210 96h150c22 0 40 18 40 40v16H210z" fill="url(#wht)"/>
<rect x="222" y="108" width="34" height="18" rx="4" fill="#3b4a58"/><rect x="264" y="108" width="34" height="18" rx="4" fill="#3b4a58"/><rect x="306" y="108" width="34" height="18" rx="4" fill="#3b4a58"/>
<rect x="210" y="136" width="190" height="5" fill="#2fbf62"/>
<path d="M-10 70h150c55 0 92 40 100 82H-10z" fill="url(#red)"/>
<path d="M120 84c34 4 62 30 72 58h-58c-8-22-12-42-14-58z" fill="#20262d"/>
<path d="M126 90c26 6 46 26 56 48h-40c-8-16-12-32-16-48z" fill="#3a4f63" opacity=".8"/>
<rect x="-10" y="100" width="70" height="26" rx="3" fill="#20262d"/>
<rect x="-10" y="138" width="250" height="14" fill="#e9ecef"/>
<rect x="-10" y="152" width="250" height="10" fill="#9aa3ad"/>
</svg>`;

export const LINK_IMAGES: Record<string, string> = {
  train: "url(\"data:image/svg+xml;charset=utf-8," + encodeURIComponent(TRAIN_ART) + "\")",
};
