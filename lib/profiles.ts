export const PROFILES = [
  {
    label: "Live profile",
    display: "raja-usman-portfolio.vercel.app",
    href: "https://raja-usman-portfolio.vercel.app/",
  },
  {
    label: "New profile",
    display: "claude.ai/artifact/DPDo7RD7TzGPCYznBfjAMS",
    href: "https://claude.ai/artifact/DPDo7RD7TzGPCYznBfjAMS",
  },
] as const;

export const LIVE_PROFILE_URL = PROFILES[0].href;
export const NEW_PROFILE_URL = PROFILES[1].href;
