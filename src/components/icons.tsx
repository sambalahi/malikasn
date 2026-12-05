import React from "react";

export type IconProps = React.SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

function Icon({ children, ...props }: IconProps) {
  return (
    <svg {...base} {...props} width={props.width ?? 24} height={props.height ?? 24}>
      {children}
    </svg>
  );
}

export const IconMenu = (p: IconProps) => (
  <Icon {...p}><path d="M4 6h16M4 12h16M4 18h16" /></Icon>
);

export const IconClose = (p: IconProps) => (
  <Icon {...p}><path d="M18 6 6 18M6 6l12 12" /></Icon>
);

export const IconSearch = (p: IconProps) => (
  <Icon {...p}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></Icon>
);

export const IconChevronDown = (p: IconProps) => (
  <Icon {...p}><path d="m6 9 6 6 6-6" /></Icon>
);

export const IconChevronRight = (p: IconProps) => (
  <Icon {...p}><path d="m9 6 6 6-6 6" /></Icon>
);

export const IconArrowRight = (p: IconProps) => (
  <Icon {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>
);

export const IconArrowUpRight = (p: IconProps) => (
  <Icon {...p}><path d="M7 17 17 7M8 7h9v9" /></Icon>
);

export const IconArrowUp = (p: IconProps) => (
  <Icon {...p}><path d="M12 19V5M6 11l6-6 6 6" /></Icon>
);

export const IconArrowDown = (p: IconProps) => (
  <Icon {...p}><path d="M12 5v14M6 13l6 6 6-6" /></Icon>
);

export const IconMapPin = (p: IconProps) => (
  <Icon {...p}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></Icon>
);

export const IconPhone = (p: IconProps) => (
  <Icon {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" /></Icon>
);

export const IconMail = (p: IconProps) => (
  <Icon {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></Icon>
);

export const IconClock = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></Icon>
);

export const IconCalendar = (p: IconProps) => (
  <Icon {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></Icon>
);

export const IconUser = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></Icon>
);

export const IconUsers = (p: IconProps) => (
  <Icon {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></Icon>
);

export const IconDocument = (p: IconProps) => (
  <Icon {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" /></Icon>
);

export const IconDownload = (p: IconProps) => (
  <Icon {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></Icon>
);

export const IconUpload = (p: IconProps) => (
  <Icon {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" /></Icon>
);

export const IconCheckCircle = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></Icon>
);

export const IconAlertCircle = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8v4M12 16h.01" /></Icon>
);

export const IconAlertTriangle = (p: IconProps) => (
  <Icon {...p}><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><path d="M12 9v4M12 17h.01" /></Icon>
);

export const IconInfo = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M12 16v-4M12 8h.01" /></Icon>
);

export const IconEye = (p: IconProps) => (
  <Icon {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></Icon>
);

export const IconFile = (p: IconProps) => (
  <Icon {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /></Icon>
);

export const IconBuilding = (p: IconProps) => (
  <Icon {...p}><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" /></Icon>
);

export const IconHome = (p: IconProps) => (
  <Icon {...p}><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /><path d="M9 21v-7h6v7" /></Icon>
);

export const IconStar = (p: IconProps) => (
  <Icon {...p}><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01Z" /></Icon>
);

export const IconHeart = (p: IconProps) => (
  <Icon {...p}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></Icon>
);

export const IconExternalLink = (p: IconProps) => (
  <Icon {...p}><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></Icon>
);

export const IconMessage = (p: IconProps) => (
  <Icon {...p}><path d="M21 12a8 8 0 0 1-11.6 7.14L3 21l1.86-6.4a8 8 0 1 1 16.14-2.6Z" /></Icon>
);

export const IconSend = (p: IconProps) => (
  <Icon {...p}><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></Icon>
);

export const IconPlus = (p: IconProps) => (
  <Icon {...p}><path d="M12 5v14M5 12h14" /></Icon>
);

export const IconMinus = (p: IconProps) => (
  <Icon {...p}><path d="M5 12h14" /></Icon>
);

export const IconTrash = (p: IconProps) => (
  <Icon {...p}><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /></Icon>
);

export const IconEdit = (p: IconProps) => (
  <Icon {...p}><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" /></Icon>
);

export const IconShare = (p: IconProps) => (
  <Icon {...p}><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" /></Icon>
);

export const IconFilter = (p: IconProps) => (
  <Icon {...p}><path d="M22 3H2l8 9.46V19l4 2v-8.54Z" /></Icon>
);

export const IconList = (p: IconProps) => (
  <Icon {...p}><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></Icon>
);

export const IconGrid = (p: IconProps) => (
  <Icon {...p}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></Icon>
);

export const IconFacebook = (p: IconProps) => (
  <Icon {...p}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" /></Icon>
);

export const IconInstagram = (p: IconProps) => (
  <Icon {...p}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></Icon>
);

export const IconYoutube = (p: IconProps) => (
  <Icon {...p}><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17Z" /><path d="m10 15 5-3-5-3Z" /></Icon>
);

export const IconWhatsapp = (p: IconProps) => (
  <Icon {...p}><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z" /><path d="M9 11.5h.01M14 8h.01M16 14h.01" /></Icon>
);

export const IconGlobe = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></Icon>
);

export const IconTrendingUp = (p: IconProps) => (
  <Icon {...p}><path d="M22 7 13.5 15.5 8.5 10.5 2 17" /><path d="M16 7h6v6" /></Icon>
);

export const IconShield = (p: IconProps) => (
  <Icon {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /></Icon>
);

export const IconBriefcase = (p: IconProps) => (
  <Icon {...p}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></Icon>
);

export const IconGraduationCap = (p: IconProps) => (
  <Icon {...p}><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c0 1.5 2.5 3 6 3s6-1.5 6-3v-5M22 10v6" /></Icon>
);

export const IconHeartPulse = (p: IconProps) => (
  <Icon {...p}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /><path d="M7 12h2.5l1.5-3 2 5 1.5-2H17" /></Icon>
);

export const IconSeedling = (p: IconProps) => (
  <Icon {...p}><path d="M12 22V12" /><path d="M12 12C12 8 8 5 4 5c0 4 4 7 8 7ZM12 12c0-4 4-7 8-7 0 4-4 7-8 7Z" /></Icon>
);

export const IconStore = (p: IconProps) => (
  <Icon {...p}><path d="m2 7 2-4h16l2 4M2 7a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M22 7v13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7" /><path d="M5 21v-8M19 21v-8" /></Icon>
);

export const IconTruck = (p: IconProps) => (
  <Icon {...p}><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18h-5M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></Icon>
);

export const IconCar = (p: IconProps) => (
  <Icon {...p}><path d="M19 17h-2l-1-4H8l-1 4H5a1 1 0 0 1-1-1v-5a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5a1 1 0 0 1-1 1Z" /><path d="M8 10h8M7 17h.01M17 17h.01" /></Icon>
);

export const IconCamera = (p: IconProps) => (
  <Icon {...p}><path d="M4 7h3l1.5-2h7L17 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" /><circle cx="12" cy="13" r="4" /></Icon>
);

export const IconVideo = (p: IconProps) => (
  <Icon {...p}><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m22 9-6 3 6 3Z" /></Icon>
);

export const IconLayers = (p: IconProps) => (
  <Icon {...p}><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></Icon>
);

export const IconTarget = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></Icon>
);

export const IconSliders = (p: IconProps) => (
  <Icon {...p}><path d="M3 6.5h2.5M3 12h2.5M3 17.5h2.5M18 6.5h2.5M18 12h2.5M18 17.5h2.5M3 3v1h18v3H3zM3 18h18v2H3z" /></Icon>
);

export const IconScale = (p: IconProps) => (
  <Icon {...p}><path d="M12 3v18M8 21h8M5 7h14" /><path d="m16 7 2-4 2 4-2 2Z" /><path d="M8 7 6 3 4 7l2 2Z" /><path d="M4 12c0 4 4 5 8 5s8-1 8-5" /></Icon>
);

export const IconLock = (p: IconProps) => (
  <Icon {...p}><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></Icon>
);

export const IconBot = (p: IconProps) => (
  <Icon {...p}><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 8V4M8 4h8" /><path d="M2 13h2M20 13h2M8 13h.01M12 13h.01M16 13h.01M9 17a2 2 0 0 0 6 0" /></Icon>
);

export const IconSun = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></Icon>
);

export const IconMoon = (p: IconProps) => (
  <Icon {...p}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" /></Icon>
);

export const IconWater = (p: IconProps) => (
  <Icon {...p}><path d="M12 2 6 11a6 6 0 0 0 12 0Z" /></Icon>
);

export const IconParking = (p: IconProps) => (
  <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 17V7h4a3 3 0 0 1 0 6H9" /></Icon>
);

export const IconMegaphone = (p: IconProps) => (
  <Icon {...p}><path d="m3 11 18-6v13L3 13Z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></Icon>
);

export const IconMoney = (p: IconProps) => (
  <Icon {...p}><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /><path d="M6 12h.01M18 12h.01" /></Icon>
);

export const IconTree = (p: IconProps) => (
  <Icon {...p}><path d="M12 22v-4M12 4V2M12 4c3 2 5 5 5 8a5 5 0 0 1-5 5 5 5 0 0 1-5-5c0-3 2-6 5-8" /><path d="M8 13a5 5 0 0 1 8 0" /></Icon>
);

export const IconMap = (p: IconProps) => (
  <Icon {...p}><path d="m9 3-6 2v15l6-2 6 2 6-2V3l-6 2-6-2Z" /><path d="M9 3v15M15 5v15" /></Icon>
);

export const IconBell = (p: IconProps) => (
  <Icon {...p}><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></Icon>
);

export const IconLogout = (p: IconProps) => (
  <Icon {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></Icon>
);

export const IconDashboard = (p: IconProps) => (
  <Icon {...p}><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></Icon>
);

export const IconWallet = (p: IconProps) => (
  <Icon {...p}><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 5v14a2 2 0 0 0 2 2h16v-5" /><path d="M18 12a2 2 0 0 0 0 4h4v-4Z" /></Icon>
);

export const IconGavel = (p: IconProps) => (
  <Icon {...p}><path d="m14 13-7.5 7.5a2.12 2.12 0 0 1-3-3L11 10" /><path d="m16 13 2-2a2.1 2.1 0 0 0 0-3l-4-4a2.1 2.1 0 0 0-3 0l-4 4a2.1 2.1 0 0 0 0 3l3.5 3.5" /><path d="M14 11l-3-3M20 21 8 9" /></Icon>
);

export const IconRefresh = (p: IconProps) => (
  <Icon {...p}><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8" /><path d="M21 3v5h-5" /></Icon>
);

export const IconSupport = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><path d="M12 17h.01" /></Icon>
);

export const IconAccessibility = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M12 3v18M3 12h18" /><circle cx="12" cy="7" r="1.5" /></Icon>
);

export const IconMonitor = (p: IconProps) => (
  <Icon {...p}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></Icon>
);

export const IconMic = (p: IconProps) => (
  <Icon {...p}><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v5" /></Icon>
);

export const IconAuthority = (p: IconProps) => (
  <Icon {...p}><path d="M12 3 3 8v2h18V8l-9-5Z" /><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18" /></Icon>
);

export const IconBirth = (p: IconProps) => (
  <Icon {...p}><path d="M12 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" /><circle cx="12" cy="12" r="8" /><path d="M12 20v-8M3 16h6M15 16h6" /></Icon>
);

export const IconLand = (p: IconProps) => (
  <Icon {...p}><path d="m3 21 18 0M3 21 9 6l6 15M3 21l6-15M9 6l6 15M6 12h12" /><path d="m12 3 2 3h-4Z" /></Icon>
);

export const IconTool = (p: IconProps) => (
  <Icon {...p}><path d="M14.7 6.3a4.5 4.5 0 0 0 6 6L14 19l-3-3 6.7-6.7" /><path d="m11 8-6.3 6.3a2.1 2.1 0 0 0 3 3L14 11" /></Icon>
);

export const IconWrench = (p: IconProps) => (
  <Icon {...p}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></Icon>
);

export const IconChart = (p: IconProps) => (
  <Icon {...p}><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 6-6" /><path d="M17 8h4v4" /></Icon>
);

export const IconLandscape = (p: IconProps) => (
  <Icon {...p}><path d="m3 18 6-8 4 5 3-4 5 7H3Z" /><circle cx="15" cy="7" r="2" /><path d="M5 12l2-6" /></Icon>
);

export const IconLocation = (p: IconProps) => (
  <Icon {...p}><path d="M12 2a8 8 0 0 0-8 8c0 5.5 6.5 11.2 7.4 12a.8.8 0 0 0 1.2 0c.9-.8 7.4-6.5 7.4-12a8 8 0 0 0-8-8Z" /><circle cx="12" cy="10" r="3" /></Icon>
);

export const IconCheck = (p: IconProps) => (
  <Icon {...p}><path d="M20 6 9 17l-5-5" /></Icon>
);

export const IconChevronLeft = (p: IconProps) => (
  <Icon {...p}><path d="m15 6-6 6 6 6" /></Icon>
);

export const IconPlay = (p: IconProps) => (
  <Icon {...p}><path d="m8 5 11 7-11 7V5Z" /></Icon>
);

export const IconPause = (p: IconProps) => (
  <Icon {...p}><path d="M9 5v14M15 5v14" /></Icon>
);

export const IconNetwork = (p: IconProps) => (
  <Icon {...p}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><path d="M6.5 10v2a3 3 0 0 0 3 3h4.5" /><circle cx="17.5" cy="10" r="2.2" /></Icon>
);

export const IconBook = (p: IconProps) => (
  <Icon {...p}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></Icon>
);

export const IconHistory = (p: IconProps) => (
  <Icon {...p}><path d="M3 3v5h5" /><path d="M3.05 13a9 9 0 1 0 .5-4" /><path d="M12 7v5l3 3" /></Icon>
);

export const IconUserCheck = (p: IconProps) => (
  <Icon {...p}><circle cx="9" cy="8" r="4" /><path d="M2 21a8 8 0 0 1 14.5-4.5" /><path d="m16 19 2 2 4-4" /></Icon>
);

export const IconPrinter = (p: IconProps) => (
  <Icon {...p}><path d="M6 9V2h12v7" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" rx="1" /></Icon>
);

export const IconEyeOff = (p: IconProps) => (
  <Icon {...p}><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.5 13.5 0 0 0 2 11s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" /><path d="m1 1 22 22" /></Icon>
);

export const IconChevronUp = (p: IconProps) => (
  <Icon {...p}><path d="m6 15 6-6 6 6" /></Icon>
);

export const IconSave = (p: IconProps) => (
  <Icon {...p}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" /><path d="M17 21v-8H7v8M7 3v5h8" /></Icon>
);

export const IconSettings = (p: IconProps) => (
  <Icon {...p}><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /><path d="M19.4 15a1.7 1.7 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.82-.33 1.7 1.7 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.51 1.7 1.7 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .33-1.82 1.7 1.7 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.51-1 1.7 1.7 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.82.33h.01a1.7 1.7 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51h.01a1.7 1.7 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.33 1.82v.01a1.7 1.7 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z" /></Icon>
);

export const IconRepeat = (p: IconProps) => (
  <Icon {...p}><path d="M17 2l4 4-4 4" /><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4" /><path d="M21 13v1a4 4 0 0 1-4 4H3" /></Icon>
);

// Type d'interface pour permettre le rendu conditionnel
export type IconComponent = typeof IconMenu;