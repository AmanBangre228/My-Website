"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useDragControls, useMotionValue } from "framer-motion";
import {
  Folder,
  FolderOpen,
  User,
  FileText,
  Mail,
  Search,
  Wind,
  Cpu,
  Compass,
  Copy,
  Check,
  ExternalLink,
  Phone,
  MapPin,
  Globe,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Minus,
  Square,
  X,
  Minimize2,
  Settings,
  Palette,
  Sparkles,
  Sun,
  RefreshCw,
  Image as ImageIcon,
  XCircle,
} from "lucide-react";
import styles from "./RetroOS.module.css";

type AppId = "explorer" | "about" | "resume" | "contact" | "settings";
type ExplorerRoute = "projects" | "wing" | "datacenter" | "drone";
type WallpaperId =
  | "meadow"
  | "aurora"
  | "sakura"
  | "autumn"
  | "retro"
  | "orbit"
  | "sunset";
type ThemeMode = "warm" | "bright" | "dark";

interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  initialPos: { x: number; y: number };
  size: { w: number; h: number };
}

interface ProjectMedia {
  type: "image" | "video";
  src: string;
  label: string;
}

interface ProjectData {
  id: "wing" | "datacenter" | "drone";
  title: string;
  subtitle: string;
  date: string;
  metrics: { label: string; value: string }[];
  bullets: string[];
  media: ProjectMedia[];
}

const WALLPAPERS: Record<
  WallpaperId,
  { name: string; bg: string; video?: string; poster?: string }
> = {
  meadow: {
    name: "Meadow",
    bg: "#0b1624",
    video: "/wallpapers/meadow.mp4",
    poster: "/wallpapers/meadow.jpg",
  },
  aurora: {
    name: "Aurora",
    bg: "#07131c",
    video: "/wallpapers/aurora.mp4",
    poster: "/wallpapers/aurora.jpg",
  },
  sakura: {
    name: "Sakura",
    bg: "#120d16",
    video: "/wallpapers/sakura.mp4",
    poster: "/wallpapers/sakura.jpg",
  },
  autumn: {
    name: "Autumn",
    bg: "#1b0e0a",
    video: "/wallpapers/autumn.mp4",
    poster: "/wallpapers/autumn.jpg",
  },
  retro: {
    name: "Sky",
    bg: "linear-gradient(180deg, #2b7b9e 0%, #368db2 58%, #3c97bc 100%)",
  },
  orbit: {
    name: "Night",
    bg: "linear-gradient(180deg, #0b1624 0%, #13283d 60%, #18344d 100%)",
  },
  sunset: {
    name: "Sunset",
    bg: "linear-gradient(180deg, #2f3b5c 0%, #7d4455 55%, #c76942 100%)",
  },
};

const ACCENTS = [
  { name: "Light Blue", hex: "#5CE1FF", ink: "#0b141c" },
  { name: "Orange", hex: "#d1532b", ink: "#faf4e6" },
  { name: "Blue", hex: "#00C2FF", ink: "#10161d" },
  { name: "Lime", hex: "#C8FF00", ink: "#161a12" },
  { name: "Pink", hex: "#FF2D78", ink: "#ffffff" },
  { name: "Amber", hex: "#FF7B00", ink: "#ffffff" },
];

const THEMES: Record<
  ThemeMode,
  {
    name: string;
    surface: string;
    surfaceAlt: string;
    border: string;
    ink: string;
    muted: string;
    input: string;
    hover: string;
    taskbar: string;
  }
> = {
  warm: {
    name: "Warm",
    surface: "#f5ecd7",
    surfaceAlt: "#faf4e6",
    border: "#d9ccb0",
    ink: "#242220",
    muted: "#5e5850",
    input: "#ffffff",
    hover: "rgba(36, 34, 32, 0.08)",
    taskbar: "rgba(245, 236, 215, 0.94)",
  },
  bright: {
    name: "Bright",
    surface: "#ffffff",
    surfaceAlt: "#f4f6f9",
    border: "#dce2eb",
    ink: "#181a1f",
    muted: "#5d6675",
    input: "#ffffff",
    hover: "rgba(24, 26, 31, 0.06)",
    taskbar: "rgba(255, 255, 255, 0.92)",
  },
  dark: {
    name: "Dark",
    surface: "#17191f",
    surfaceAlt: "#1f222b",
    border: "#2f3442",
    ink: "#f2efe9",
    muted: "#a5adbd",
    input: "#111318",
    hover: "rgba(255, 255, 255, 0.08)",
    taskbar: "rgba(23, 25, 31, 0.92)",
  },
};

const PROJECTS: Record<"wing" | "datacenter" | "drone", ProjectData> = {
  wing: {
    id: "wing",
    title: "Multi-Element Formula Front Wing",
    subtitle: "Fusion 360 · ANSYS Fluent",
    date: "Feb 2026",
    metrics: [
      { label: "Downforce", value: "~3438 N (~350 kg)" },
      { label: "Drag", value: "~1470 N (~150 kg)" },
      { label: "|Cl / Cd|", value: "2.33" },
      { label: "Freestream", value: "216 km/h" },
    ],
    bullets: [
      "Collaborated with collegiate motorsport team to conduct steady-state RANS (k-ω SST) simulations at 216 km/h with ground plane and half-domain symmetry (~1.2M cells).",
      "Resolved full-scale Cd = 0.617 and Cl = -1.44, validating slot-gap flow attachment across all 4 elements, ground-effect suction amplification, and trailing vortices.",
      "Achieved residuals ~10⁻⁵ confirming engineering-level solver convergence.",
    ],
    media: [
      { type: "image", src: "/showcase/wing-iso.png", label: "Isometric View" },
      { type: "image", src: "/showcase/wing-pressure.png", label: "Pressure Contour" },
      { type: "image", src: "/showcase/wing-pathline.png", label: "Flow Pathlines" },
    ],
  },
  datacenter: {
    id: "datacenter",
    title: "Data Center Thermal & Airflow Optimization",
    subtitle: "Fusion 360 · ANSYS Fluent",
    date: "Aug 2026",
    metrics: [
      { label: "Active AC Peak", value: "48.3°C" },
      { label: "Passive Chimney", value: "52.6°C" },
      { label: "Sealed Ceiling", value: "67.4°C" },
      { label: "Energy Error", value: "< 0.8%" },
    ],
    bullets: [
      "Constructed Poly-Hexcore mesh with CHT + k-ω SST turbulence model to capture buoyancy-driven flow and recirculation vortexes in a 3 × 3 × 3 m server room.",
      "Evaluated active AC cooling (2.0 m/s under-floor draft), stabilizing peak hardware at 48.3°C with energy conservation error <0.8%.",
      "Assessed power-failure dynamics with passive thermal chimney (0.08 kg/s), keeping hardware at 52.6°C while room absorbed >2700 W from ambient, and simulated sealed meltdown ceiling of 67.4°C.",
    ],
    media: [
      { type: "video", src: "/showcase/dc-vel.mp4", label: "Velocity Animation" },
      { type: "video", src: "/showcase/dc-temp.mp4", label: "Thermal Animation" },
      { type: "image", src: "/showcase/dc-hero.png", label: "CFD Overview" },
      { type: "image", src: "/showcase/dc-temp.png", label: "Temperature Plot" },
      { type: "image", src: "/showcase/dc-vel.png", label: "Velocity Plot" },
      { type: "image", src: "/showcase/dc-pressure.png", label: "Pressure Plot" },
    ],
  },
  drone: {
    id: "drone",
    title: "Gesture-Piloted Drone with Solar Docking",
    subtitle: "Fusion 360 · ANSYS",
    date: "Mar 2026 – Present",
    metrics: [
      { label: "Controller", value: "Arduino + MPU6050" },
      { label: "Airframe", value: "Hexacopter" },
      { label: "Docking", value: "Solar Inductive" },
    ],
    bullets: [
      "Coordinated cross-functional hardware integration for gesture-controlled hexacopter using Arduino Nano + MPU6050.",
      "Programmed signal multiplexer to safely interface radio commands with flight controllers.",
      "Engineered a solar-powered inductive docking station for autonomous wireless drone charging, extending operational endurance.",
    ],
    media: [
      { type: "image", src: "/showcase/drone-3d.jpg", label: "Drone 3D CAD" },
      { type: "image", src: "/showcase/dock-3d.jpg", label: "Solar Dock 3D CAD" },
    ],
  },
};

const INITIAL_WINDOWS: Record<AppId, WindowState> = {
  explorer: {
    id: "explorer",
    title: "File Explorer — Projects",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 21,
    initialPos: { x: 150, y: 42 },
    size: { w: 920, h: 600 },
  },
  about: {
    id: "about",
    title: "About Aman",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 22,
    initialPos: { x: 210, y: 74 },
    size: { w: 680, h: 480 },
  },
  resume: {
    id: "resume",
    title: "Resume — Aman Manoj Bangre",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 23,
    initialPos: { x: 250, y: 54 },
    size: { w: 780, h: 580 },
  },
  contact: {
    id: "contact",
    title: "Contact",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 24,
    initialPos: { x: 290, y: 96 },
    size: { w: 680, h: 440 },
  },
  settings: {
    id: "settings",
    title: "Settings — Personalize",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 25,
    initialPos: { x: 320, y: 84 },
    size: { w: 700, h: 500 },
  },
};

function DraggableWindow({
  win,
  isFocused,
  icon,
  dragConstraints,
  onFocus,
  onMinimize,
  onMaximize,
  onClose,
  children,
}: {
  win: WindowState;
  isFocused: boolean;
  icon: React.ReactNode;
  dragConstraints: React.RefObject<HTMLDivElement | null>;
  onFocus: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const dragControls = useDragControls();
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const savedOffset = useRef({ x: 0, y: 0 });
  const prevMax = useRef(win.isMaximized);

  useEffect(() => {
    if (win.isMaximized && !prevMax.current) {
      savedOffset.current = { x: dragX.get(), y: dragY.get() };
      dragX.set(0);
      dragY.set(0);
    } else if (!win.isMaximized && prevMax.current) {
      dragX.set(savedOffset.current.x);
      dragY.set(savedOffset.current.y);
    }
    prevMax.current = win.isMaximized;
  }, [win.isMaximized, dragX, dragY]);

  return (
    <motion.div
      drag={!win.isMaximized}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={dragConstraints}
      onMouseDown={onFocus}
      className={`${styles.osWindow} ${isFocused ? styles.osWindowFocused : ""} ${
        win.isMaximized ? styles.osWindowMax : ""
      }`}
      style={
        win.isMaximized
          ? {
              left: 0,
              top: 0,
              width: "100%",
              height: "100%",
              zIndex: win.zIndex,
              x: dragX,
              y: dragY,
            }
          : {
              left: win.initialPos.x,
              top: win.initialPos.y,
              width: win.size.w,
              height: win.size.h,
              zIndex: win.zIndex,
              x: dragX,
              y: dragY,
            }
      }
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ type: "spring", stiffness: 340, damping: 28 }}
      role="dialog"
      aria-label={win.title}
    >
      <div
        className={styles.titleBar}
        onPointerDown={(e) => {
          onFocus();
          if (!win.isMaximized) dragControls.start(e);
        }}
        onDoubleClick={onMaximize}
      >
        <div className={styles.titleLeft}>
          <span className={styles.titleBadge}>{icon}</span>
          <span className={styles.windowTitle}>{win.title}</span>
        </div>

        <div className={styles.winControls} onPointerDown={(e) => e.stopPropagation()}>
          <button
            className={styles.winCtrlBtn}
            onClick={onMinimize}
            aria-label="Minimize"
            title="Minimize"
          >
            <Minus size={15} />
          </button>
          <button
            className={styles.winCtrlBtn}
            onClick={onMaximize}
            aria-label={win.isMaximized ? "Restore" : "Maximize"}
            title={win.isMaximized ? "Restore" : "Maximize"}
          >
            {win.isMaximized ? <Minimize2 size={14} /> : <Square size={13} />}
          </button>
          <button
            className={`${styles.winCtrlBtn} ${styles.winCtrlClose}`}
            onClick={onClose}
            aria-label="Close"
            title="Close"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {children}
    </motion.div>
  );
}

export default function RetroOS() {
  const desktopRef = useRef<HTMLDivElement>(null);

  const [windows, setWindows] = useState<Record<AppId, WindowState>>(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(30);
  const [focusedId, setFocusedId] = useState<AppId | null>(null);

  // Explorer internal navigation state
  const [explorerHistory, setExplorerHistory] = useState<ExplorerRoute[]>(["projects"]);
  const [explorerIdx, setExplorerIdx] = useState(0);
  const [search, setSearch] = useState("");
  const [mediaIdx, setMediaIdx] = useState(0);

  // Customization state
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");
  const [wallpaper, setWallpaper] = useState<WallpaperId>("meadow");
  const [accentIdx, setAccentIdx] = useState(0);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [grainEnabled, setGrainEnabled] = useState(true);

  // Desktop utilities
  const [clock, setClock] = useState("14:15");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const currentExplorerRoute = explorerHistory[explorerIdx];
  const currentAccent = ACCENTS[accentIdx];
  const currentTheme = THEMES[themeMode];

  const anyVisibleWindow = Object.values(windows).some((w) => w.isOpen && !w.isMinimized);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
      );
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const closeMenu = () => setContextMenu(null);
    window.addEventListener("click", closeMenu);
    return () => window.removeEventListener("click", closeMenu);
  }, []);

  const focusWindow = (id: AppId) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setFocusedId(id);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: true, isMinimized: false, zIndex: nextZ },
    }));
  };

  const toggleFromTaskbar = (id: AppId) => {
    const win = windows[id];
    if (!win.isOpen || win.isMinimized) {
      focusWindow(id);
    } else if (focusedId === id) {
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], isMinimized: true },
      }));
      setFocusedId(null);
    } else {
      focusWindow(id);
    }
  };

  const minimizeWindow = (id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
    if (focusedId === id) setFocusedId(null);
  };

  const maximizeWindow = (id: AppId) => {
    focusWindow(id);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized },
    }));
  };

  const closeWindow = (id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMinimized: false, isMaximized: false },
    }));
    if (focusedId === id) setFocusedId(null);
  };

  const closeAllWindows = () => {
    setWindows((prev) => {
      const next = { ...prev };
      (Object.keys(next) as AppId[]).forEach((k) => {
        next[k] = { ...next[k], isOpen: false, isMinimized: false, isMaximized: false };
      });
      return next;
    });
    setFocusedId(null);
  };

  const navigateExplorer = (route: ExplorerRoute) => {
    setMediaIdx(0);
    focusWindow("explorer");
    if (route === currentExplorerRoute) return;
    const next = explorerHistory.slice(0, explorerIdx + 1);
    next.push(route);
    setExplorerHistory(next);
    setExplorerIdx(next.length - 1);
  };

  const handleDesktopRefresh = () => {
    setIsRefreshing(true);
    setRefreshTick((t) => t + 1);
    setTimeout(() => setIsRefreshing(false), 260);
  };

  const cycleWallpaper = () => {
    const order = Object.keys(WALLPAPERS) as WallpaperId[];
    const next = order[(order.indexOf(wallpaper) + 1) % order.length];
    setWallpaper(next);
  };

  const cycleTheme = () => {
    const order: ThemeMode[] = ["warm", "bright", "dark"];
    const next = order[(order.indexOf(themeMode) + 1) % order.length];
    setThemeMode(next);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const x = Math.min(e.clientX, window.innerWidth - 230);
    const y = Math.min(e.clientY, window.innerHeight - 260);
    setContextMenu({ x, y });
  };

  const copyText = (value: string, label: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const folderItems = [
    {
      id: "wing" as const,
      name: "Formula Front Wing",
      meta: "CFD · Fusion 360 & ANSYS Fluent",
      color: "#d1532b",
      icon: <Wind size={22} />,
    },
    {
      id: "datacenter" as const,
      name: "Data Center Thermal",
      meta: "3D CHT · Airflow Optimization",
      color: "#3487ab",
      icon: <Cpu size={22} />,
    },
    {
      id: "drone" as const,
      name: "Solar Drone & Dock",
      meta: "Hexacopter · Inductive Charging",
      color: "#537b6d",
      icon: <Compass size={22} />,
    },
  ].filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.meta.toLowerCase().includes(search.toLowerCase())
  );

  const explorerCrumbs: Record<ExplorerRoute, string[]> = {
    projects: ["This PC", "Aman Bangre", "Projects"],
    wing: ["This PC", "Aman Bangre", "Projects", "Formula Front Wing"],
    datacenter: ["This PC", "Aman Bangre", "Projects", "Data Center Thermal"],
    drone: ["This PC", "Aman Bangre", "Projects", "Solar Drone & Dock"],
  };

  const currentProject =
    currentExplorerRoute === "wing" ||
    currentExplorerRoute === "datacenter" ||
    currentExplorerRoute === "drone"
      ? PROJECTS[currentExplorerRoute]
      : null;

  const activeMedia = currentProject
    ? currentProject.media[mediaIdx] ?? currentProject.media[0]
    : null;

  return (
    <main
      ref={desktopRef}
      onContextMenu={handleContextMenu}
      className={`${styles.desktop} ${grainEnabled ? "paper-grain" : ""}`}
      style={{
        ["--wallpaper-bg" as string]: WALLPAPERS[wallpaper].bg,
        ["--win-surface" as string]: currentTheme.surface,
        ["--win-surface-alt" as string]: currentTheme.surfaceAlt,
        ["--win-border" as string]: currentTheme.border,
        ["--win-ink" as string]: currentTheme.ink,
        ["--win-muted" as string]: currentTheme.muted,
        ["--win-input" as string]: currentTheme.input,
        ["--win-hover" as string]: currentTheme.hover,
        ["--win-taskbar" as string]: currentTheme.taskbar,
        ["--win-accent" as string]: currentAccent.hex,
        ["--win-accent-ink" as string]: currentAccent.ink,
        ["--win-titlebar" as string]: currentAccent.hex,
        ["--win-title-ink" as string]: currentAccent.ink,
        ["--hero-accent" as string]:
          currentAccent.hex === "#d1532b" ? "#f5ecd7" : currentAccent.hex,
      }}
    >
      {/* Refresh Flash */}
      <AnimatePresence>
        {isRefreshing && (
          <motion.div
            className={styles.refreshFlash}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        )}
      </AnimatePresence>

      {/* Live Video Wallpaper or Retro-Futuristic SVG Wallpaper */}
      {WALLPAPERS[wallpaper].video ? (
        <div className={styles.wallpaperVideoWrap} aria-hidden="true">
          {motionEnabled ? (
            <video
              key={wallpaper}
              className={styles.wallpaperVideo}
              src={WALLPAPERS[wallpaper].video}
              poster={WALLPAPERS[wallpaper].poster}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
            />
          ) : (
            <img
              className={styles.wallpaperVideo}
              src={WALLPAPERS[wallpaper].poster}
              alt=""
            />
          )}
          <div className={styles.wallpaperScrim} />
        </div>
      ) : (
        <svg
          className={styles.wallpaperSvg}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <ellipse
            cx="720"
            cy="430"
            rx="760"
            ry="290"
            transform="rotate(-14 720 430)"
            fill="none"
            stroke="#f5ecd7"
            strokeWidth="2.5"
            strokeOpacity="0.65"
          />

          {/* Moon */}
          <circle cx="1090" cy="185" r="52" fill="#f5ecd7" fillOpacity="0.86" />
          <circle cx="1076" cy="172" r="14" fill="#d9ccb0" fillOpacity="0.45" />
          <circle cx="1108" cy="204" r="9" fill="#d9ccb0" fillOpacity="0.45" />

          {/* Starbursts */}
          <g
            className={motionEnabled ? styles.starTwinkle : undefined}
            transform="translate(260, 210)"
            fill="#f5ecd7"
          >
            <path d="M0,-58 L7,-7 L58,0 L7,7 L0,58 L-7,7 L-58,0 L-7,-7 Z" />
            <path
              d="M0,-34 L5,-5 L34,0 L5,5 L0,34 L-5,5 L-34,0 L-5,-5 Z"
              transform="rotate(45)"
            />
          </g>
          <g
            className={motionEnabled ? styles.starTwinkleDelay : undefined}
            transform="translate(1310, 520)"
            fill="#f5ecd7"
          >
            <path d="M0,-42 L5,-5 L42,0 L5,5 L0,42 L-5,5 L-42,0 L-5,-5 Z" />
            <path
              d="M0,-24 L4,-4 L24,0 L4,4 L0,24 L-4,4 L-24,0 L-4,-4 Z"
              transform="rotate(45)"
            />
          </g>

          {/* Retro Horizon Bands */}
          <path d="M-60,730 Q360,620 820,860 L-60,920 Z" fill="#f5ecd7" />
          <path d="M-60,775 Q360,670 760,910 L-60,930 Z" fill="#e5a93c" />
          <path d="M-60,820 Q340,720 690,930 L-60,930 Z" fill="#d1532b" />
          <path d="M-60,865 Q300,780 600,930 L-60,930 Z" fill="#537b6d" />

          <path d="M920,920 Q1180,680 1500,720 L1500,920 Z" fill="#d1532b" />
          <path d="M990,920 Q1220,730 1500,765 L1500,920 Z" fill="#e5a93c" />
          <path d="M1070,920 Q1260,785 1500,815 L1500,920 Z" fill="#537b6d" />

          {/* Retro Rocket */}
          <g className={motionEnabled ? styles.rocketFloat : undefined}>
            <path d="M1195,390 L980,910 L1085,910 Z" fill="#f5ecd7" fillOpacity="0.9" />
            <path d="M1195,390 L1020,910 L1055,910 Z" fill="#e5a93c" fillOpacity="0.72" />
            <g transform="translate(1205, 340) rotate(18)">
              <path d="M0,-62 C18,-35 20,10 14,36 L-14,36 C-20,10 -18,-35 0,-62 Z" fill="#f5ecd7" />
              <path d="M0,-62 C8,-45 12,-32 13,-24 L-13,-24 C-12,-32 -8,-45 0,-62 Z" fill="#d1532b" />
              <path d="M-15,12 L-30,42 L-12,34 Z" fill="#d1532b" />
              <path d="M15,12 L30,42 L12,34 Z" fill="#d1532b" />
              <circle cx="0" cy="-4" r="7" fill="#242220" />
            </g>
          </g>
        </svg>
      )}

      {/* Left Desktop Shortcuts */}
      <motion.nav
        key={`rail-${refreshTick}`}
        className={styles.iconRail}
        aria-label="Desktop shortcuts"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {[
          { id: "explorer" as const, label: "Projects", icon: <Folder size={24} color="#e5a93c" fill="#e5a93c" /> },
          { id: "about" as const, label: "About", icon: <User size={24} color="#3487ab" /> },
          { id: "resume" as const, label: "Resume", icon: <FileText size={24} color="#537b6d" /> },
          { id: "contact" as const, label: "Contact", icon: <Mail size={24} color="#d1532b" /> },
          { id: "settings" as const, label: "Settings", icon: <Settings size={24} /> },
        ].map((item, i) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className={`${styles.desktopIcon} ${
              windows[item.id].isOpen && !windows[item.id].isMinimized
                ? styles.desktopIconActive
                : ""
            }`}
            onClick={() => focusWindow(item.id)}
          >
            <span className={styles.iconBox}>{item.icon}</span>
            <span className={styles.iconLabel}>{item.label}</span>
          </motion.button>
        ))}
      </motion.nav>

      {/* Clean Desktop Greeting when all windows are closed/minimized */}
      <AnimatePresence>
        {!anyVisibleWindow && (
          <motion.section
            key={`hero-${refreshTick}`}
            className={styles.desktopHero}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
          >
            <span className={styles.desktopHeroEyebrow}>Hi, I&apos;m</span>
            <h1 className={styles.desktopHeroTitle}>Aman Bangre</h1>
            <p className={styles.desktopHeroSub}>
              Mechanical Engineer · CAD, CFD &amp; Thermal Systems
            </p>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Multi-Window Layer */}
      <div className={styles.windowLayer}>
        <AnimatePresence>
          {/* 1. Windows File Explorer Window */}
          {windows.explorer.isOpen && !windows.explorer.isMinimized && (
            <DraggableWindow
              key="win-explorer"
              win={windows.explorer}
              isFocused={focusedId === "explorer"}
              icon={<FolderOpen size={15} />}
              dragConstraints={desktopRef}
              onFocus={() => focusWindow("explorer")}
              onMinimize={() => minimizeWindow("explorer")}
              onMaximize={() => maximizeWindow("explorer")}
              onClose={() => closeWindow("explorer")}
            >
              <div className={styles.explorerToolbar}>
                <div className={styles.navArrows}>
                  <button
                    className={styles.navArrowBtn}
                    onClick={() => {
                      if (explorerIdx > 0) {
                        setMediaIdx(0);
                        setExplorerIdx(explorerIdx - 1);
                      }
                    }}
                    disabled={explorerIdx === 0}
                    aria-label="Back"
                  >
                    <ArrowLeft size={15} />
                  </button>
                  <button
                    className={styles.navArrowBtn}
                    onClick={() => {
                      if (explorerIdx < explorerHistory.length - 1) {
                        setMediaIdx(0);
                        setExplorerIdx(explorerIdx + 1);
                      }
                    }}
                    disabled={explorerIdx === explorerHistory.length - 1}
                    aria-label="Forward"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>

                <div className={styles.addressBar}>
                  {explorerCrumbs[currentExplorerRoute].map((crumb, idx) => (
                    <React.Fragment key={crumb}>
                      {idx > 0 && <ChevronRight size={13} />}
                      <button
                        className={styles.crumbBtn}
                        onClick={() => {
                          if (crumb === "Projects" || crumb === "Aman Bangre" || crumb === "This PC") {
                            navigateExplorer("projects");
                          }
                        }}
                      >
                        {crumb}
                      </button>
                    </React.Fragment>
                  ))}
                </div>

                <div className={styles.explorerSearch}>
                  <Search size={13} />
                  <input
                    type="text"
                    placeholder="Search Projects..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      if (currentExplorerRoute !== "projects") navigateExplorer("projects");
                    }}
                  />
                </div>
              </div>

              <div className={styles.explorerBody}>
                <aside className={styles.sidebar}>
                  <div className={styles.sidebarGroup}>Projects</div>
                  <button
                    className={`${styles.sidebarItem} ${
                      currentExplorerRoute === "projects" ? styles.sidebarItemActive : ""
                    }`}
                    onClick={() => navigateExplorer("projects")}
                  >
                    <Folder size={16} color="#e5a93c" />
                    All Projects
                  </button>
                  <button
                    className={`${styles.sidebarItem} ${
                      currentExplorerRoute === "wing" ? styles.sidebarItemActive : ""
                    }`}
                    onClick={() => navigateExplorer("wing")}
                  >
                    <Wind size={16} color="#d1532b" />
                    F1 Front Wing
                  </button>
                  <button
                    className={`${styles.sidebarItem} ${
                      currentExplorerRoute === "datacenter" ? styles.sidebarItemActive : ""
                    }`}
                    onClick={() => navigateExplorer("datacenter")}
                  >
                    <Cpu size={16} color="#3487ab" />
                    Data Center CFD
                  </button>
                  <button
                    className={`${styles.sidebarItem} ${
                      currentExplorerRoute === "drone" ? styles.sidebarItemActive : ""
                    }`}
                    onClick={() => navigateExplorer("drone")}
                  >
                    <Compass size={16} color="#537b6d" />
                    Solar Drone Dock
                  </button>

                  <div className={styles.sidebarGroup}>Quick Open</div>
                  <button className={styles.sidebarItem} onClick={() => focusWindow("about")}>
                    <User size={16} />
                    About
                  </button>
                  <button className={styles.sidebarItem} onClick={() => focusWindow("resume")}>
                    <FileText size={16} />
                    Resume
                  </button>
                  <button className={styles.sidebarItem} onClick={() => focusWindow("contact")}>
                    <Mail size={16} />
                    Contact
                  </button>
                  <button className={styles.sidebarItem} onClick={() => focusWindow("settings")}>
                    <Settings size={16} />
                    Settings
                  </button>
                </aside>

                <div className={styles.mainPane}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentExplorerRoute}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                    >
                      {currentExplorerRoute === "projects" && (
                        <>
                          <h2 className={styles.sectionTitle}>Projects</h2>
                          <p className={styles.sectionSub}>
                            Open any folder to inspect CAD models, CFD plots, and centered simulation videos.
                          </p>
                          <div className={styles.folderGrid}>
                            {folderItems.map((folder) => (
                              <motion.button
                                key={folder.id}
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.98 }}
                                className={styles.folderCard}
                                onClick={() => navigateExplorer(folder.id)}
                              >
                                <span
                                  className={styles.folderIconBadge}
                                  style={{ backgroundColor: folder.color }}
                                >
                                  {folder.icon}
                                </span>
                                <span className={styles.folderName}>{folder.name}</span>
                                <span className={styles.folderMeta}>{folder.meta}</span>
                              </motion.button>
                            ))}
                          </div>
                        </>
                      )}

                      {currentProject && activeMedia && (
                        <>
                          <h2 className={styles.sectionTitle}>{currentProject.title}</h2>
                          <p className={styles.sectionSub}>
                            {currentProject.subtitle} · {currentProject.date}
                          </p>

                          <div className={styles.mediaStage}>
                            <AnimatePresence mode="wait">
                              <motion.div
                                key={activeMedia.src}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.18 }}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                {activeMedia.type === "video" ? (
                                  <video
                                    src={activeMedia.src}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    controls
                                  />
                                ) : (
                                  <img src={activeMedia.src} alt={activeMedia.label} />
                                )}
                              </motion.div>
                            </AnimatePresence>
                          </div>

                          <div className={styles.thumbStrip}>
                            {currentProject.media.map((m, idx) => (
                              <button
                                key={m.src}
                                className={`${styles.thumbBtn} ${
                                  idx === mediaIdx ? styles.thumbBtnActive : ""
                                }`}
                                onClick={() => setMediaIdx(idx)}
                              >
                                {m.label}
                              </button>
                            ))}
                          </div>

                          <div className={styles.metricsGrid}>
                            {currentProject.metrics.map((metric) => (
                              <div key={metric.label} className={styles.metricCard}>
                                <div className={styles.metricValue}>{metric.value}</div>
                                <div className={styles.metricLabel}>{metric.label}</div>
                              </div>
                            ))}
                          </div>

                          <ul className={styles.bulletList}>
                            {currentProject.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className={styles.statusBar}>
                <span>
                  {currentExplorerRoute === "projects"
                    ? `${folderItems.length} folders`
                    : currentProject
                    ? `${currentProject.media.length} media files`
                    : "Ready"}
                </span>
                <span>Aman OS · Nagpur, India</span>
              </div>
            </DraggableWindow>
          )}

          {/* 2. About Window */}
          {windows.about.isOpen && !windows.about.isMinimized && (
            <DraggableWindow
              key="win-about"
              win={windows.about}
              isFocused={focusedId === "about"}
              icon={<User size={15} />}
              dragConstraints={desktopRef}
              onFocus={() => focusWindow("about")}
              onMinimize={() => minimizeWindow("about")}
              onMaximize={() => maximizeWindow("about")}
              onClose={() => closeWindow("about")}
            >
              <div className={styles.mainPane}>
                <div className={styles.sheetStack}>
                  <div>
                    <h2 className={styles.sectionTitle}>Aman Manoj Bangre</h2>
                    <p className={styles.sectionSub}>
                      Mechanical Engineering Undergraduate · YCCE, Nagpur
                    </p>
                  </div>
                  <div className={styles.cardBlock}>
                    <p style={{ fontSize: 14.5, lineHeight: 1.65 }}>
                      Mechanical Engineering student at Yeshwantrao Chavan College of Engineering
                      (YCCE), Nagpur (Expected 2027), focused on Computational Fluid Dynamics (CFD),
                      thermal management, and 3D CAD hardware. My work spans Formula front wing
                      aerodynamics, data center thermal airflow optimization, and gesture-piloted
                      autonomous drone hardware with solar inductive docking.
                    </p>
                  </div>
                  <div className={styles.cardBlock}>
                    <div className={styles.cardHeading}>Technical Tools</div>
                    <div className={styles.pillRow}>
                      {[
                        "Fusion 360",
                        "SolidWorks",
                        "AutoCAD",
                        "ANSYS Fluent",
                        "ANSYS Workbench",
                        "ANSYS APDL",
                        "SpaceClaim",
                        "ANSYS Discovery",
                      ].map((tool) => (
                        <span key={tool} className={styles.skillPill}>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </DraggableWindow>
          )}

          {/* 3. Resume Window */}
          {windows.resume.isOpen && !windows.resume.isMinimized && (
            <DraggableWindow
              key="win-resume"
              win={windows.resume}
              isFocused={focusedId === "resume"}
              icon={<FileText size={15} />}
              dragConstraints={desktopRef}
              onFocus={() => focusWindow("resume")}
              onMinimize={() => minimizeWindow("resume")}
              onMaximize={() => maximizeWindow("resume")}
              onClose={() => closeWindow("resume")}
            >
              <div className={styles.mainPane}>
                <div className={styles.sheetStack}>
                  <div>
                    <h2 className={styles.sectionTitle}>Aman Manoj Bangre</h2>
                    <p className={styles.sectionSub}>
                      +91 9403248529 · amanvbangre@gmail.com · amanbangre.in · Nagpur, India
                    </p>
                  </div>

                  <div className={styles.cardBlock}>
                    <div className={styles.cardHeading}>Education</div>
                    <div className={styles.resumeRow}>
                      <span className={styles.primaryText}>
                        Yeshwantrao Chavan College of Engineering (YCCE) — B.E. Mechanical Engineering
                      </span>
                      <span className={styles.metaText}>Expected 2027 · CGPA: 7.18</span>
                    </div>
                    <div className={styles.resumeRow}>
                      <span className={styles.primaryText}>
                        Seth Kesrimal Porwal College, Kamptee — Higher Secondary (12th)
                      </span>
                      <span className={styles.metaText}>2023 · 55.5%</span>
                    </div>
                    <div className={styles.resumeRow}>
                      <span className={styles.primaryText}>
                        St. Joseph Convent High School, Kamptee — Secondary (10th)
                      </span>
                      <span className={styles.metaText}>2021 · 77.4%</span>
                    </div>
                  </div>

                  <div className={styles.cardBlock}>
                    <div className={styles.cardHeading}>Experience</div>
                    <div className={styles.resumeRow}>
                      <span className={styles.primaryText}>
                        CAD Training Intern — G2G Innovation (4 Weeks, Remote)
                      </span>
                      <span className={styles.metaText}>Jun 2025 – Jul 2025</span>
                    </div>
                    <ul className={styles.bulletList} style={{ marginTop: 6 }}>
                      <li>
                        Collaborated with fellow trainees in design reviews; completed structured
                        program in CAD fundamentals, 3D part modeling, assemblies, and drafting,
                        establishing parametric workflows aligned with industry practices.
                      </li>
                    </ul>
                  </div>

                  <div className={styles.cardBlock}>
                    <div className={styles.cardHeading}>Projects</div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      <div>
                        <div className={styles.resumeRow}>
                          <span className={styles.primaryText}>
                            Gesture-Piloted Drone with Solar Docking · Fusion 360, ANSYS
                          </span>
                          <span className={styles.metaText}>Mar 2026 – Present</span>
                        </div>
                        <ul className={styles.bulletList} style={{ marginTop: 4 }}>
                          <li>
                            Coordinated cross-functional hardware integration for gesture-controlled
                            hexacopter using Arduino Nano + MPU6050; programmed signal multiplexer
                            to safely interface radio commands with flight controllers.
                          </li>
                          <li>
                            Engineered a solar-powered inductive docking station for autonomous
                            wireless drone charging, extending operational endurance.
                          </li>
                        </ul>
                      </div>

                      <div>
                        <div className={styles.resumeRow}>
                          <span className={styles.primaryText}>
                            Data Center Thermal Management &amp; Airflow Optimization · Fusion 360, ANSYS Fluent
                          </span>
                          <span className={styles.metaText}>Aug 2026</span>
                        </div>
                        <ul className={styles.bulletList} style={{ marginTop: 4 }}>
                          <li>
                            Constructed Poly-Hexcore mesh with CHT + k-ω SST turbulence model in a
                            3 × 3 × 3 m server room; active AC cooling (2.0 m/s under-floor draft)
                            stabilized peak hardware at 48.3°C (energy error &lt;0.8%).
                          </li>
                          <li>
                            Assessed power-failure passive thermal chimney (0.08 kg/s) keeping
                            hardware at 52.6°C while absorbing &gt;2700 W, and simulated sealed
                            meltdown ceiling of 67.4°C.
                          </li>
                        </ul>
                      </div>

                      <div>
                        <div className={styles.resumeRow}>
                          <span className={styles.primaryText}>
                            Multi-Element Formula Front Wing CAD &amp; CFD Study · Fusion 360, ANSYS Fluent
                          </span>
                          <span className={styles.metaText}>Feb 2026</span>
                        </div>
                        <ul className={styles.bulletList} style={{ marginTop: 4 }}>
                          <li>
                            Conducted steady-state RANS (k-ω SST) simulations at 216 km/h with
                            ground plane and half-domain symmetry (~1.2M cells); resolved Cd = 0.617,
                            Cl = -1.44, downforce ~3438 N (~350 kg), drag ~1470 N (~150 kg),
                            |Cl/Cd| = 2.33.
                          </li>
                          <li>
                            Validated slot-gap flow attachment across all 4 elements, ground-effect
                            suction amplification, and trailing vortices with residuals ~10⁻⁵.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className={styles.cardBlock}>
                    <div className={styles.cardHeading}>Certifications</div>
                    <ul className={styles.bulletList}>
                      <li>Master CFD Analysis with ANSYS Fluent — Udemy (Instructor: Sabyasachi Majumder)</li>
                      <li>NPTEL Product Design and Manufacturing — IIT Kanpur</li>
                      <li>NPTEL Fundamentals of Manufacturing Processes — IIT Roorkee</li>
                    </ul>
                  </div>

                  <div className={styles.cardBlock}>
                    <div className={styles.cardHeading}>Technical Skills</div>
                    <div className={styles.pillRow}>
                      {[
                        "Fusion 360",
                        "SolidWorks",
                        "AutoCAD",
                        "ANSYS Fluent",
                        "ANSYS Workbench",
                        "ANSYS APDL",
                        "SpaceClaim",
                        "ANSYS Discovery",
                      ].map((tool) => (
                        <span key={tool} className={styles.skillPill}>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </DraggableWindow>
          )}

          {/* 4. Contact Window */}
          {windows.contact.isOpen && !windows.contact.isMinimized && (
            <DraggableWindow
              key="win-contact"
              win={windows.contact}
              isFocused={focusedId === "contact"}
              icon={<Mail size={15} />}
              dragConstraints={desktopRef}
              onFocus={() => focusWindow("contact")}
              onMinimize={() => minimizeWindow("contact")}
              onMaximize={() => maximizeWindow("contact")}
              onClose={() => closeWindow("contact")}
            >
              <div className={styles.mainPane}>
                <div className={styles.sheetStack}>
                  <div>
                    <h2 className={styles.sectionTitle}>Contact</h2>
                    <p className={styles.sectionSub}>
                      Reach out for Mechanical Engineering, CAD, or CFD collaborations.
                    </p>
                  </div>

                  <div className={styles.contactGrid}>
                    <button
                      className={styles.contactCard}
                      onClick={() => copyText("amanvbangre@gmail.com", "email")}
                    >
                      {copiedField === "email" ? (
                        <Check size={18} color="#537b6d" />
                      ) : (
                        <Copy size={18} color="#d1532b" />
                      )}
                      <div>
                        <div className={styles.primaryText}>
                          {copiedField === "email" ? "Copied Email!" : "amanvbangre@gmail.com"}
                        </div>
                        <div className={styles.metaText}>Click to copy email</div>
                      </div>
                    </button>

                    <button
                      className={styles.contactCard}
                      onClick={() => copyText("+91 9403248529", "phone")}
                    >
                      {copiedField === "phone" ? (
                        <Check size={18} color="#537b6d" />
                      ) : (
                        <Phone size={18} color="#3487ab" />
                      )}
                      <div>
                        <div className={styles.primaryText}>
                          {copiedField === "phone" ? "Copied Phone!" : "+91 9403248529"}
                        </div>
                        <div className={styles.metaText}>Click to copy phone</div>
                      </div>
                    </button>

                    <a
                      className={styles.contactCard}
                      href="https://www.linkedin.com/in/aman-bangre-11209828a"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={18} color="#00C2FF" />
                      <div>
                        <div className={styles.primaryText}>LinkedIn</div>
                        <div className={styles.metaText}>aman-bangre-11209828a</div>
                      </div>
                    </a>

                    <a
                      className={styles.contactCard}
                      href="https://www.amanbangre.in/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Globe size={18} color="#FF7B00" />
                      <div>
                        <div className={styles.primaryText}>amanbangre.in</div>
                        <div className={styles.metaText}>Portfolio Website</div>
                      </div>
                    </a>

                    <div className={styles.contactCard}>
                      <MapPin size={18} color="#FF2D78" />
                      <div>
                        <div className={styles.primaryText}>Nagpur, India</div>
                        <div className={styles.metaText}>YCCE Mechanical Engineering</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </DraggableWindow>
          )}

          {/* 5. Settings Window */}
          {windows.settings.isOpen && !windows.settings.isMinimized && (
            <DraggableWindow
              key="win-settings"
              win={windows.settings}
              isFocused={focusedId === "settings"}
              icon={<Settings size={15} />}
              dragConstraints={desktopRef}
              onFocus={() => focusWindow("settings")}
              onMinimize={() => minimizeWindow("settings")}
              onMaximize={() => maximizeWindow("settings")}
              onClose={() => closeWindow("settings")}
            >
              <div className={styles.mainPane}>
                <div className={styles.sheetStack}>
                  <div>
                    <h2 className={styles.sectionTitle}>Personalize OS</h2>
                    <p className={styles.sectionSub}>
                      Switch between Warm, Bright, and Dark themes, wallpapers, and accents.
                    </p>
                  </div>

                  <div className={styles.settingsGrid}>
                    <div className={styles.cardBlock}>
                      <div className={styles.cardHeading}>
                        <Sun size={18} />
                        Theme
                      </div>
                      <div className={styles.optionRow}>
                        {(["warm", "bright", "dark"] as ThemeMode[]).map((mode) => (
                          <button
                            key={mode}
                            className={`${styles.optionBtn} ${
                              themeMode === mode ? styles.optionBtnActive : ""
                            }`}
                            onClick={() => setThemeMode(mode)}
                          >
                            {THEMES[mode].name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={styles.cardBlock}>
                      <div className={styles.cardHeading}>
                        <Sparkles size={18} />
                        Wallpaper
                      </div>
                      <div className={styles.optionRow}>
                        {(Object.keys(WALLPAPERS) as WallpaperId[]).map((key) => (
                          <button
                            key={key}
                            className={`${styles.optionBtn} ${
                              wallpaper === key ? styles.optionBtnActive : ""
                            }`}
                            onClick={() => setWallpaper(key)}
                          >
                            {WALLPAPERS[key].name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={styles.cardBlock}>
                      <div className={styles.cardHeading}>
                        <Palette size={18} />
                        Accent
                      </div>
                      <div className={styles.optionRow}>
                        {ACCENTS.map((accent, idx) => (
                          <button
                            key={accent.name}
                            className={`${styles.optionBtn} ${
                              accentIdx === idx ? styles.optionBtnActive : ""
                            }`}
                            onClick={() => setAccentIdx(idx)}
                          >
                            <span
                              className={styles.swatchDot}
                              style={{ backgroundColor: accent.hex }}
                            />
                            {accent.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={styles.cardBlock}>
                      <div className={styles.cardHeading}>Effects</div>
                      <div className={styles.toggleRow}>
                        <span>Live Motion</span>
                        <button
                          className={`${styles.optionBtn} ${
                            motionEnabled ? styles.optionBtnActive : ""
                          }`}
                          onClick={() => setMotionEnabled((v) => !v)}
                        >
                          {motionEnabled ? "ON" : "OFF"}
                        </button>
                      </div>
                      <div className={styles.toggleRow}>
                        <span>Retro Paper Grain</span>
                        <button
                          className={`${styles.optionBtn} ${
                            grainEnabled ? styles.optionBtnActive : ""
                          }`}
                          onClick={() => setGrainEnabled((v) => !v)}
                        >
                          {grainEnabled ? "ON" : "OFF"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </DraggableWindow>
          )}
        </AnimatePresence>
      </div>

      {/* Windows Right-Click Context Menu */}
      <AnimatePresence>
        {contextMenu && (
          <motion.div
            className={styles.contextMenu}
            style={{ left: contextMenu.x, top: contextMenu.y }}
            initial={{ opacity: 0, scale: 0.94, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.12 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.contextItem}
              onClick={() => {
                setContextMenu(null);
                handleDesktopRefresh();
              }}
            >
              <RefreshCw size={15} />
              Refresh Desktop
            </button>
            <button
              className={styles.contextItem}
              onClick={() => {
                setContextMenu(null);
                focusWindow("explorer");
              }}
            >
              <FolderOpen size={15} />
              Open File Explorer
            </button>
            <div className={styles.contextDivider} />
            <button
              className={styles.contextItem}
              onClick={() => {
                setContextMenu(null);
                cycleWallpaper();
              }}
            >
              <ImageIcon size={15} />
              Next Wallpaper
            </button>
            <button
              className={styles.contextItem}
              onClick={() => {
                setContextMenu(null);
                cycleTheme();
              }}
            >
              <Sun size={15} />
              Switch Theme ({THEMES[themeMode].name})
            </button>
            <div className={styles.contextDivider} />
            <button
              className={styles.contextItem}
              onClick={() => {
                setContextMenu(null);
                closeAllWindows();
              }}
            >
              <XCircle size={15} />
              Close All Windows
            </button>
            <button
              className={styles.contextItem}
              onClick={() => {
                setContextMenu(null);
                focusWindow("settings");
              }}
            >
              <Settings size={15} />
              Personalize
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Centered Floating Hovering Taskbar (NO neon dots on the right!) */}
      <div className={styles.taskbarWrap}>
        <footer className={styles.taskbar}>
          {[
            { id: "explorer" as const, label: "Explorer", icon: <Folder size={18} /> },
            { id: "about" as const, label: "About", icon: <User size={18} /> },
            { id: "resume" as const, label: "Resume", icon: <FileText size={18} /> },
            { id: "contact" as const, label: "Contact", icon: <Mail size={18} /> },
            { id: "settings" as const, label: "Settings", icon: <Settings size={18} /> },
          ].map((app) => {
            const win = windows[app.id];
            const isFocused = focusedId === app.id && win.isOpen && !win.isMinimized;
            return (
              <button
                key={app.id}
                className={`${styles.taskBtn} ${win.isOpen ? styles.taskBtnOpen : ""} ${
                  isFocused ? styles.taskBtnFocused : ""
                }`}
                onClick={() => toggleFromTaskbar(app.id)}
              >
                {app.icon}
                <span className={styles.taskBtnLabel}>{app.label}</span>
                {win.isOpen && <span className={styles.taskDot} />}
              </button>
            );
          })}
          <span className={styles.taskDivider} />
          <div className={styles.clock}>{clock}</div>
        </footer>
      </div>
    </main>
  );
}
