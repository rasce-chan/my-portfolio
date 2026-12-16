"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaFacebook,
  FaGithub,
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";

/* =====================================================================
   EDIT YOUR CONTENT HERE
   ===================================================================== */

const NAME = "Andrew Dionisio Ras";
const ROLE = "Information Technology Student";
const EMAIL = "andrewdionisio.ras@hcdc.edu.ph";
// Free key from https://web3forms.com (enter your email, they send you the key).
// Paste it between the quotes so the contact form can send messages directly.
const WEB3FORMS_KEY = "";

const socials = [
  { label: "GitHub", href: "https://github.com/rasce-chan", Icon: FaGithub },
  { label: "Facebook", href: "https://www.facebook.com/andrew.ras17", Icon: FaFacebook },
  { label: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`, Icon: SiGmail },
];

const skillGroups = [
  {
    group: "Programming languages",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "SQL"],
  },
  {
    group: "Frameworks and libraries",
    items: ["React", "Next.js", "Tailwind CSS", "Node.js"],
  },
  {
    group: "Tools and platforms",
    items: ["Git", "GitHub", "Visual Studio Code", "Figma"],
  },
  {
    group: "Areas of work",
    items: ["Web development", "User interface design", "Database design"],
  },
];

const education = [
  {
    title: "Bachelor of Science in Information Technology",
    place: "Holy Cross of Davao College",
    period: "2024 – Present",
    note: "Relevant coursework: Web Development, Databases, Networking.",
  },
  {
    title: "Senior High School (TVL Strand)",
    place: "Davao City National High School",
    period: "2022 – 2024",
    note: "Graduated with Industrial Arts, With Honors.",
  },
];

const experience = [
  {
    title: "Blockchain Seminar Workshop",
    place: "Holy Cross of Davao College",
    period: "2026",
    note: "Specialist experienced in building scalable decentralized solutions and driving Web3 adoption across local and global teams.",
  },
  {
    title: "CEBU Tour Participant",
    place: "Cebu City",
    period: "2026",
    note: "Observed professional workflows and engaged with practitioners in the field.",
  },
];

const certifications = [
  "Certificate of Completion, Educational Tour",
];

// Certificate pictures: put the files in public/certificates/
const certificateImages = [
  {
    title: "Certificate of Completion: Educational Tour",
    src: "/photos/cert.jpg",
  },
];

const projects = [
  {
    tag: "Web Development",
    year: "2026",
    title: "Clinic Appointment System",
    desc: "A responsive portfolio presenting my résumé, skills, projects, and tour photographs. It features an interactive 3D map of the companies visited during the industry tour.",
    tech: ["PHP", "CSS", "JSscript"],
    repo: "https://github.com/loure01/clinic-appointment-system", // change to your repository link
  },
  {
    tag: "Full Stack",
    year: "2025",
    title: "Barkada Budget Tracker",
    desc: "Two or three sentences: what the project does, who it is for, and your role in building it.",
    tech: ["React", "Node.js", "PostgreSQL"],
    repo: "https://github.com/loure01/Barkada-Budget-Tracker", // replace with this project's repository link
  },
  {
    tag: "Web Application",
    year: "2025",
    title: "HAWAKMOANGBEAT+",
    desc: "Two or three sentences: what the project does, who it is for, and your role in building it.",
    tech: ["EXPO SNACK, FIRABASE"],
    repo: "https://github.com/rasce-chan/HAWAK-MO-ANG-BEAT", // replace with this project's repository link
  },
];

const tourPhotos = [
  { src: "/photos/mata.jpg", caption: "MATA Technologies Inc" },
  { src: "/photos/mario.jpg", caption: "Mariosoft Solutions" },
  { src: "/photos/cubeworks.jpg", caption: "Cubeworks Technology Consulting and Solutions, Inc." },
  { src: "/photos/sansan.jpg", caption: "SANSAN Global Development Center, Inc." },
  { src: "/photos/rivan.jpg", caption: "Rivan IT Cebu" },
  { src: "/photos/planetarium.jpg", caption: "PAGASA Visayas Planetarium" },
];

const PROFILE_PHOTO = "/photos/profile.jpg";
const ABOUT_PHOTO = "/photos/about.jpg";
const CV_FILE = "/photos/Resume.pdf";

// Learning journal: photos of my handwritten journal pages.
// Put the pictures in public/photos/journal/ (journal-1.jpg to journal-5.jpg),
// or change the paths below to match your own file names.
type JournalPage = {
  title: string;
  date: string;
  note: string;
  photo: string;
};

const journal: JournalPage[] = [
  { title: "MATA Tech", date: "November 25, 2026", note: "Add one short line about this page.", photo: "/photos/journal/mata.journal.jpg" },
  { title: "Mariosoft", date: "November 25, 2026", note: "Add one short line about this page.", photo: "/photos/journal/mario.journal.jpg" },
  { title: "Cubeworks", date: "November 26, 2026", note: "Add one short line about this page.", photo: "/photos/journal/cubeworks.journal.jpg" },
  { title: "Sansan dev.", date: "November 26, 2026", note: "Add one short line about this page.", photo: "/photos/journal/sansan.jpg" },
  { title: "RivanIT", date: "November 27, 2026", note: "Add one short line about this page.", photo: "/photos/journal/rivanit.journal.jpg" },
];


/* ===================================================================== */

const display =
  "font-[family-name:var(--font-anton,Impact)] uppercase leading-[0.95]";
const ease = [0.22, 1, 0.36, 1] as const;

// 3D map is loaded only in the browser (it uses WebGL)
const CebuMap = dynamic(() => import("./CebuMap"), {
  ssr: false,
  loading: () => <div className="h-[72vh] min-h-[520px] border border-white/10" />,
});

/* ---------- building blocks ---------- */

/** Photo that fills its (relative) parent. If the file is missing, it hides itself. */
function Photo({
  src,
  alt,
  priority = false,
  position = "center",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  position?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(max-width: 768px) 100vw, 50vw"
      style={{ objectPosition: position }}
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 25, stiffness: 300 });
  const sy = useSpring(y, { damping: 25, stiffness: 300 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX - 8);
      y.set(e.clientY - 8);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-4 w-4 rounded-full bg-emerald-400 mix-blend-difference md:block"
    />
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function SlideHeading({
  children,
  label,
}: {
  children: React.ReactNode;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 0.4, 1], ["8%", "0%", "0%"]);

  return (
    <div ref={ref} className="overflow-hidden">
      {label && (
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-400">
          {label}
        </p>
      )}
      <motion.h2 style={{ x }} className={`${display} text-4xl md:text-6xl`}>
        {children}
        <span className="text-emerald-400">.</span>
      </motion.h2>
    </div>
  );
}

function PillButton({
  children,
  href = "#",
  download = false,
  onClick,
}: {
  children: React.ReactNode;
  href?: string;
  download?: boolean;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download || undefined}
      onClick={onClick}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setPos({
          x: (e.clientX - (r.left + r.width / 2)) * 0.25,
          y: (e.clientY - (r.top + r.height / 2)) * 0.25,
        });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={pos}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className="group inline-flex items-center gap-4 rounded-full bg-emerald-600 py-1.5 pl-6 pr-1.5 text-xs font-bold uppercase tracking-wider text-white"
    >
      {children}
      <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-emerald-600 transition-transform duration-300 group-hover:translate-x-1">
        <FaArrowRight size={12} />
      </span>
    </motion.a>
  );
}

function SocialRow({ size = "h-10 w-10" }: { size?: string }) {
  return (
    <div className="flex items-center gap-2">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          className={`${size} grid place-items-center rounded-full border border-white/25 text-sm transition hover:border-emerald-400 hover:bg-emerald-600`}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}

function ProjectCard({ p, index }: { p: (typeof projects)[number]; index: number }) {
  return (
    <Reveal delay={(index % 2) * 0.08}>
      <motion.div
        whileHover={{ y: -6, borderColor: "#34d399" }}
        transition={{ duration: 0.25 }}
        className="relative flex h-full flex-col border border-white/10 bg-white/[0.03] p-6"
      >
        <span
          className={`${display} absolute right-5 top-4 text-6xl text-emerald-600/20`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-400">
          {p.tag} · {p.year}
        </p>
        <h3 className={`${display} mt-3 pr-16 text-2xl md:text-3xl`}>{p.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-gray-400">{p.desc}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-300"
            >
              {t}
            </span>
          ))}
        </div>

        {p.repo && (
          <a
            href={p.repo}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-5 py-2 text-[11px] font-bold uppercase tracking-wider transition hover:border-emerald-400 hover:bg-emerald-600"
          >
            <FaGithub /> View on GitHub
          </a>
        )}
      </motion.div>
    </Reveal>
  );
}

function TimelineItem({
  title,
  place,
  period,
  note,
}: {
  title: string;
  place: string;
  period: string;
  note: string;
}) {
  return (
    <Reveal className="border-l-2 border-emerald-600 pl-5">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
        {period}
      </p>
      <h4 className="mt-1 text-base font-semibold">{title}</h4>
      <p className="text-sm text-gray-400">{place}</p>
      <p className="mt-1 text-sm leading-relaxed text-gray-500">{note}</p>
    </Reveal>
  );
}

/** Soft gradients that melt a photo into the dark page (red tint + fade to the page color). */
function PhotoBlend({ vignette = false }: { vignette?: boolean }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-950/40 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050d09] via-[#050d09]/25 to-transparent" />
      {vignette && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#050d09_100%)]" />
      )}
    </>
  );
}

function CertImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="absolute inset-0 grid place-items-center p-4 text-center text-[11px] leading-relaxed text-gray-400">
        Add certificate image:
        <br />
        public{src}
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className="object-contain"
      onError={() => setFailed(true)}
    />
  );
}

/** Certificate thumbnails; click one to view it full size. */
function Certificates() {
  const [open, setOpen] = useState<(typeof certificateImages)[number] | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div
        className={`grid gap-4 pt-2 ${
          certificateImages.length > 1 ? "sm:grid-cols-2" : ""
        }`}
      >
        {certificateImages.map((c) => (
          <button
            key={c.src}
            onClick={() => setOpen(c)}
            aria-label={`View ${c.title}`}
            className="group w-full text-center"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.3),transparent_70%)]">
              {/* edges fade into the page; the fade lifts on hover so the whole certificate shows */}
              <div className="absolute inset-0 transition [-webkit-mask-image:radial-gradient(ellipse_at_center,black_72%,transparent_100%)] [mask-image:radial-gradient(ellipse_at_center,black_72%,transparent_100%)] group-hover:[-webkit-mask-image:none] group-hover:[mask-image:none]">
                <CertImage src={c.src} alt={c.title} />
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-400">{c.title}</p>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
              Click to enlarge
            </p>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[150] grid place-items-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <button
              onClick={() => setOpen(null)}
              aria-label="Close"
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/30 text-sm hover:border-emerald-400 hover:bg-emerald-600"
            >
              ✕
            </button>
            <div
              className="relative h-[85vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <CertImage src={open.src} alt={open.title} sizes="90vw" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- timeline theme ---------- */

type TPt = [number, number];
type TRgb = [number, number, number];
type TBranch = {
  pts: TPt[];
  w: number;
  rgb: TRgb;
  main: boolean;
  prune: number; // 0 = fully drawn, 1 = fully retracted
  state: "alive" | "pruning" | "waiting" | "regrow";
  timer: number;
  glow: number;
  flash: number;
  label: string;
};
type Spark = { x: number; y: number; vx: number; vy: number; life: number; rgb: TRgb };
type Popup = { x: number; y: number; life: number };

/**
 * Fixed canvas behind the whole page: one golden "sacred" timeline with glowing
 * branches. Branches light up near the mouse and show a label; clicking the
 * background prunes the nearest branch, and it slowly regrows.
 */
function TimelineBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const PAR = 0.35; // how much the timeline moves compared to the page scroll
    const GOLD: TRgb = [255, 196, 87];
    const EMERALD: TRgb = [47, 191, 113];
    const MINT: TRgb = [140, 240, 190];

    let W = 0;
    let H = 0;
    let dpr = 1;
    let worldH = 0;
    let lastBuildW = 0;
    let lastBuildH = 0;
    let scrollY = window.scrollY;
    let branches: TBranch[] = [];
    let sparks: Spark[] = [];
    let popups: Popup[] = [];
    const mouse = { x: -9999, y: -9999 };

    const mulberry = (a: number) => () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const build = () => {
      const rand = mulberry(11);
      const trunkX = (y: number) =>
        W * 0.62 + Math.sin(y * 0.0042) * W * 0.07 + Math.sin(y * 0.0113 + 1.3) * W * 0.025;

      const out: TBranch[] = [];
      const trunk: TPt[] = [];
      for (let y = -40; y <= worldH + 40; y += 20) trunk.push([trunkX(y), y]);
      out.push({
        pts: trunk, w: 2.6, rgb: GOLD, main: true, prune: 0, state: "alive",
        timer: 0, glow: 0, flash: 0, label: "SACRED TIMELINE",
      });

      let n = 0;
      const spawn = (x0: number, y0: number, dir: number, depth: number) => {
        const reach = (0.18 + rand() * 0.4) * Math.min(W, 1300) * (depth ? 0.55 : 1);
        const drop = 90 + rand() * 260;
        const wob = rand() * 6;
        const pts: TPt[] = [];
        const steps = 36;
        for (let k = 0; k <= steps; k++) {
          const t = k / steps;
          const s = t * t * (3 - 2 * t); // starts along the trunk, then peels away
          pts.push([x0 + dir * reach * s, y0 + drop * t + Math.sin(t * 5 + wob) * 8]);
        }
        n++;
        out.push({
          pts, w: depth ? 1 : 1.5, rgb: rand() < 0.22 ? MINT : EMERALD, main: false,
          prune: 0, state: "alive", timer: 0, glow: 0, flash: 0,
          label: `BRANCH ${String(n).padStart(3, "0")}`,
        });
        if (depth === 0 && rand() < 0.55) {
          const c = pts[Math.floor(pts.length * (0.45 + rand() * 0.35))];
          spawn(c[0], c[1], rand() < 0.5 ? -1 : 1, 1);
        }
      };

      const count = Math.max(10, Math.round(worldH / 230));
      for (let i = 0; i < count; i++) {
        const y0 = 60 + rand() * (worldH - 200);
        spawn(trunkX(y0), y0, rand() < 0.5 ? -1 : 1, 0);
      }
      branches = out;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - H);
      worldH = H + maxScroll * PAR;
      if (W !== lastBuildW || Math.abs(worldH - lastBuildH) > 250) {
        lastBuildW = W;
        lastBuildH = worldH;
        build();
      }
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onClick = (e: MouseEvent) => {
      if (document.body.style.overflow === "hidden") return; // intro still playing
      const el = e.target as HTMLElement | null;
      if (el?.closest("a,button,input,textarea,label,canvas,select")) return;
      const off = scrollY * PAR;
      let best: TBranch | null = null;
      let bestD = 150;
      let bestP: TPt | null = null;
      for (const b of branches) {
        if (b.main || b.state !== "alive") continue;
        for (const p of b.pts) {
          const d = Math.hypot(p[0] - e.clientX, p[1] - off - e.clientY);
          if (d < bestD) {
            bestD = d;
            best = b;
            bestP = p;
          }
        }
      }
      if (best && bestP) {
        best.state = "pruning";
        best.flash = 1;
        for (let i = 0; i < 26; i++) {
          const p = best.pts[Math.floor(Math.random() * best.pts.length)];
          const a = Math.random() * Math.PI * 2;
          const sp = 0.4 + Math.random() * 1.6;
          sparks.push({ x: p[0], y: p[1], vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.3, life: 1, rgb: best.rgb });
        }
        popups.push({ x: bestP[0], y: bestP[1], life: 1 });
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove);
    window.addEventListener("click", onClick);
    const ro = new ResizeObserver(resize);
    ro.observe(document.body);

    let last = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      const off = scrollY * PAR;
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (const b of branches) {
        // pruning -> waiting -> regrowing
        if (b.state === "pruning") {
          b.prune = Math.min(1, b.prune + dt / 0.9);
          if (b.prune >= 1) {
            b.state = "waiting";
            b.timer = 0;
          }
        } else if (b.state === "waiting") {
          b.timer += dt;
          if (b.timer > 3.5) b.state = "regrow";
        } else if (b.state === "regrow") {
          b.prune = Math.max(0, b.prune - dt / 1.8);
          if (b.prune <= 0) b.state = "alive";
        }
        b.flash = Math.max(0, b.flash - dt * 1.4);

        const y0 = b.pts[0][1] - off;
        const y1 = b.pts[b.pts.length - 1][1] - off;
        if (Math.max(y0, y1) < -60 || Math.min(y0, y1) > H + 60) continue; // off-screen

        // glow when the mouse is near
        let d = Infinity;
        for (let i = 0; i < b.pts.length; i += 2) {
          const p = b.pts[i];
          const dd = Math.hypot(p[0] - mouse.x, p[1] - off - mouse.y);
          if (dd < d) d = dd;
        }
        b.glow += (Math.max(0, 1 - d / 170) - b.glow) * Math.min(1, dt * 8);

        const n = Math.floor(b.pts.length * (1 - b.prune));
        if (n < 2) continue;

        const [r, g, bl] = b.rgb;
        const col = (a: number) =>
          b.flash > 0 ? `rgba(255,244,220,${a})` : `rgba(${r},${g},${bl},${a})`;

        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const p = b.pts[i];
          if (i === 0) ctx.moveTo(p[0], p[1] - off);
          else ctx.lineTo(p[0], p[1] - off);
        }
        // soft outer glow, then the bright core
        ctx.strokeStyle = col(0.06 + 0.2 * b.glow + (b.main ? 0.08 : 0) + b.flash * 0.3);
        ctx.lineWidth = b.w * 6;
        ctx.stroke();
        ctx.strokeStyle = col(Math.min(1, (b.main ? 0.7 : 0.3) + 0.6 * b.glow + b.flash * 0.5));
        ctx.lineWidth = b.w * (1 + b.glow * 0.6);
        ctx.stroke();

        if (!b.main) {
          const e = b.pts[n - 1];
          ctx.beginPath();
          ctx.arc(e[0], e[1] - off, 2.5 + 2.5 * b.glow, 0, Math.PI * 2);
          ctx.fillStyle = col(Math.min(1, 0.5 + 0.5 * b.glow));
          ctx.fill();
          if (b.glow > 0.25) {
            ctx.font = "10px ui-monospace, monospace";
            ctx.fillStyle = col(b.glow * 0.9);
            ctx.fillText(b.label, e[0] + 10, e[1] - off + 3);
          }
        } else {
          for (let wy = 360; wy < worldH; wy += 900) {
            const p = b.pts[Math.round((wy + 40) / 20)];
            if (!p) continue;
            const sy = p[1] - off;
            if (sy < -100 || sy > H + 100) continue;
            ctx.save();
            ctx.translate(p[0] + 14, sy);
            ctx.rotate(Math.PI / 2);
            ctx.font = "10px ui-monospace, monospace";
            ctx.fillStyle = "rgba(255,196,87,0.5)";
            ctx.fillText(b.label, 0, 0);
            ctx.restore();
          }
        }
      }

      // energy pulses travelling down the sacred timeline
      const trunk = branches[0];
      if (trunk) {
        for (let k = 0; k < 6; k++) {
          const pf = (t * 0.05 + k / 6) % 1;
          const p = trunk.pts[Math.floor(pf * (trunk.pts.length - 1))];
          const sy = p[1] - off;
          if (sy < -30 || sy > H + 30) continue;
          const gr = ctx.createRadialGradient(p[0], sy, 0, p[0], sy, 16);
          gr.addColorStop(0, "rgba(255,230,160,0.95)");
          gr.addColorStop(1, "rgba(255,196,87,0)");
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(p[0], sy, 16, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // sparks and "PRUNED" labels
      sparks = sparks.filter((s) => s.life > 0);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.02;
        s.life -= dt * 0.9;
        ctx.fillStyle = `rgba(${s.rgb[0]},${s.rgb[1]},${s.rgb[2]},${Math.max(0, s.life)})`;
        ctx.fillRect(s.x, s.y - off, 2, 2);
      }
      popups = popups.filter((p) => p.life > 0);
      for (const p of popups) {
        p.life -= dt * 0.8;
        ctx.font = "bold 11px ui-monospace, monospace";
        ctx.fillStyle = `rgba(255,244,220,${Math.max(0, p.life)})`;
        ctx.fillText("PRUNED", p.x + 12, p.y - off - 8);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}

/** Vertical timeline on the right edge: shows scroll progress and jumps to sections. */
const TIMELINE_ITEMS: [string, string][] = [
  ["top", "Start"],
  ["about", "About"],
  ["resume", "Résumé"],
  ["projects", "Projects"],
  ["tour", "Tour map"],
  ["gallery", "Gallery"],
  ["contact", "Contact"],
];

function TimelineNav() {
  const [active, setActive] = useState("top");
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const els = TIMELINE_ITEMS.map(([id]) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      <div className="relative flex flex-col items-end gap-6">
        <div className="absolute bottom-1 right-[5px] top-1 w-px bg-white/15" />
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-1 right-[5px] top-1 w-px origin-top bg-emerald-400"
        />
        {TIMELINE_ITEMS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="group relative flex items-center gap-3">
            <span
              className={`text-[10px] font-semibold uppercase tracking-widest transition ${
                active === id
                  ? "text-emerald-400 opacity-100"
                  : "text-white/70 opacity-0 group-hover:opacity-100"
              }`}
            >
              {label}
            </span>
            <span
              className={`h-[11px] w-[11px] rounded-full border-2 transition ${
                active === id
                  ? "scale-125 border-emerald-400 bg-emerald-400"
                  : "border-white/40 bg-[#050d09] group-hover:border-emerald-400"
              }`}
            />
          </a>
        ))}
      </div>
    </div>
  );
}

/* ---------- learning journal ---------- */

/** Picture that fills its (relative) parent. `quiet` hides the placeholder text if the file is missing. */
function PicImage({
  src,
  alt,
  fit = "cover",
  sizes = "(max-width: 768px) 100vw, 340px",
  quiet = false,
}: {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  sizes?: string;
  quiet?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    if (quiet) return null;
    return (
      <div className="absolute inset-0 grid place-items-center p-3 text-center text-[10px] leading-relaxed text-gray-400">
        Add photo:
        <br />
        public{src}
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={fit === "contain" ? "object-contain" : "object-cover"}
      onError={() => setFailed(true)}
    />
  );
}

/**
 * "Learning journal" button. On hover (or keyboard focus) the label slides to
 * "View pictures", journal pages peek out above it, and a dot pulses like a
 * timeline node. Clicking opens the timeline.
 */
function JournalButton({ onOpen }: { onOpen: () => void }) {
  const peek = journal.map((j) => j.photo).slice(0, 3);

  return (
    <div className="group relative">
      <div className="pointer-events-none absolute bottom-full left-1/2 mb-3 flex -translate-x-1/2 items-end opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
        {peek.map((src, i) => (
          <div
            key={src}
            className="relative h-20 w-14 overflow-hidden border border-emerald-400/50 bg-[#1a1a14] shadow-lg"
            style={{ transform: `rotate(${(i - 1) * 9}deg)`, marginLeft: i ? -14 : 0 }}
          >
            <PicImage src={src} alt="" sizes="60px" quiet />
          </div>
        ))}
      </div>

      <button
        onClick={onOpen}
        className="relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full border border-emerald-400/60 bg-emerald-950/50 pl-5 pr-6 text-xs font-bold uppercase tracking-wider backdrop-blur transition hover:border-emerald-300 hover:bg-emerald-600/30"
      >
        <span className="relative grid h-2.5 w-2.5 place-items-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </span>
        <span className="grid h-4 overflow-hidden leading-4">
          <span className="col-start-1 row-start-1 whitespace-nowrap transition-transform duration-300 group-hover:-translate-y-full group-focus-within:-translate-y-full">
            Learning journal
          </span>
          <span className="col-start-1 row-start-1 translate-y-full whitespace-nowrap text-emerald-300 transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
            View pictures ({journal.length})
          </span>
        </span>
      </button>
    </div>
  );
}

/** Full-screen, sideways-scrolling timeline of the handwritten journal pages. */
function JournalOverlay({ onClose }: { onClose: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0 });
  const [progress, setProgress] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const openPage = (i: number) => {
    setZoom(false);
    setViewer(i);
  };
  const step = (d: number) => {
    if (viewer === null) return;
    setZoom(false);
    setViewer((viewer + d + journal.length) % journal.length);
  };

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        if (viewer !== null) setViewer(null);
        else onClose();
        return;
      }
      if (viewer !== null) {
        if (ev.key === "ArrowRight") step(1);
        if (ev.key === "ArrowLeft") step(-1);
      } else {
        if (ev.key === "ArrowRight") scrollRef.current?.scrollBy({ left: 360, behavior: "smooth" });
        if (ev.key === "ArrowLeft") scrollRef.current?.scrollBy({ left: -360, behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <motion.div
      className="fixed inset-0 z-[160] flex flex-col bg-[#050d09]/95 backdrop-blur-sm"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.45, ease }}
    >
      {/* header */}
      <div className="flex items-start justify-between px-6 pt-6 md:px-10">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-emerald-400">
            Learning journal
          </p>
          <h2 className={`${display} mt-2 text-3xl md:text-5xl`}>
            My timeline<span className="text-emerald-400">.</span>
          </h2>
          <p className="mt-2 text-xs text-gray-400">Handwritten pages from my own journal.</p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close journal"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-sm transition hover:border-emerald-400 hover:bg-emerald-600"
        >
          ✕
        </button>
      </div>

      {/* sideways timeline */}
      <div
        ref={scrollRef}
        onWheel={(ev) => {
          const el = scrollRef.current;
          if (el && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) el.scrollLeft += ev.deltaY;
        }}
        onScroll={(ev) => {
          const el = ev.currentTarget;
          setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
        }}
        onPointerDown={(ev) => {
          if ((ev.target as HTMLElement).closest("button")) return;
          drag.current = { down: true, x: ev.clientX, left: scrollRef.current?.scrollLeft ?? 0 };
        }}
        onPointerMove={(ev) => {
          if (drag.current.down && scrollRef.current)
            scrollRef.current.scrollLeft = drag.current.left - (ev.clientX - drag.current.x);
        }}
        onPointerUp={() => (drag.current.down = false)}
        onPointerLeave={() => (drag.current.down = false)}
        className="relative mt-2 min-h-0 flex-1 cursor-grab overflow-x-auto overflow-y-hidden [scrollbar-width:none] active:cursor-grabbing"
      >
        <div className="relative flex h-full min-w-max items-stretch px-[8vw]">
          {/* the main timeline */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[16%] h-[2px] bg-gradient-to-r from-transparent via-amber-300 to-amber-300/40" />

          {journal.map((page, idx) => (
            <motion.div
              key={page.photo}
              className="relative h-full w-[46vh] min-w-[210px] shrink-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + idx * 0.12, duration: 0.7, ease }}
            >
              {/* node on the line + the date under it */}
              <div className="absolute bottom-[16%] left-1/2 z-10 -translate-x-1/2 translate-y-1/2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/50" />
                <span className="relative block h-4 w-4 rounded-full border-2 border-amber-300 bg-[#050d09]" />
              </div>
              <p className="absolute bottom-[4%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-400">
                {page.date ? `  ${page.date}` : ""}
              </p>

              {/* branch from the node up to the page */}
              <div className="absolute bottom-[16%] left-1/2 h-[4%] w-px bg-emerald-400/60" />

              {/* the handwritten page, pinned like a paper note */}
              <div className="absolute bottom-[20%] left-1/2 h-[72%] -translate-x-1/2" style={{ aspectRatio: "3 / 4" }}>
                <motion.button
                  onClick={() => openPage(idx)}
                  aria-label={`View ${page.title}`}
                  initial={false}
                  animate={{ rotate: idx % 2 ? 1.4 : -1.4 }}
                  whileHover={{ rotate: 0, y: -8 }}
                  transition={{ type: "spring", stiffness: 220, damping: 18 }}
                  className="group relative flex h-full w-full flex-col bg-[#f3e8d6] p-2 shadow-xl shadow-black/50"
                >
                  <span className="absolute -top-2 left-1/2 h-5 w-14 -translate-x-1/2 rotate-[-3deg] bg-emerald-200/40" />
                  <span className="relative block min-h-0 flex-1 bg-[#1a1a14]">
                    <PicImage src={page.photo} alt={page.title} fit="contain" sizes="320px" />
                    <span className="absolute inset-0 grid place-items-center bg-black/0 text-[10px] font-bold uppercase tracking-widest text-transparent transition group-hover:bg-black/50 group-hover:text-white">
                      View picture
                    </span>
                  </span>
                  <span className="block shrink-0 pt-2 text-left font-mono text-[10px] leading-snug text-[#2b1a0f]">
                    {page.title}
                  </span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* progress + hints */}
      <div className="px-6 pb-5 pt-2 md:px-10">
        <div className="h-[2px] bg-white/10">
          <div className="h-full bg-emerald-400" style={{ width: `${progress * 100}%` }} />
        </div>
        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">
          Scroll sideways · drag · arrow keys · Esc to close
          <span className="md:hidden"> · Tip: rotate your phone to landscape</span>
        </p>
      </div>

      {/* picture viewer with zoom, so the handwriting is easy to read */}
      <AnimatePresence>
        {viewer !== null && (
          <motion.div
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setViewer(null)}
          >
            <p className="absolute left-6 top-6 text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
              {journal[viewer].title} · {viewer + 1}/{journal.length}
            </p>
            <div className="absolute right-5 top-5 flex gap-2">
              <button
                onClick={(ev) => {
                  ev.stopPropagation();
                  setZoom(!zoom);
                }}
                className="rounded-full border border-white/30 px-4 text-[10px] font-bold uppercase tracking-widest hover:border-emerald-400 hover:bg-emerald-600"
              >
                {zoom ? "Zoom out" : "Zoom in"}
              </button>
              <button
                onClick={() => setViewer(null)}
                aria-label="Close picture"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-sm hover:border-emerald-400 hover:bg-emerald-600"
              >
                ✕
              </button>
            </div>

            <div className="relative h-[72vh] w-full max-w-4xl overflow-auto" onClick={(ev) => ev.stopPropagation()}>
              <div className={`relative ${zoom ? "h-[220%] w-[220%]" : "h-full w-full"}`}>
                <PicImage
                  key={journal[viewer].photo}
                  src={journal[viewer].photo}
                  alt={journal[viewer].title}
                  fit="contain"
                  sizes="90vw"
                />
              </div>
            </div>
            <p className="mt-3 max-w-xl text-center text-xs text-gray-400" onClick={(ev) => ev.stopPropagation()}>
              {journal[viewer].note}
            </p>

            <button
              onClick={(ev) => {
                ev.stopPropagation();
                step(-1);
              }}
              aria-label="Previous page"
              className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 hover:bg-emerald-600"
            >
              <FaChevronLeft />
            </button>
            <button
              onClick={(ev) => {
                ev.stopPropagation();
                step(1);
              }}
              aria-label="Next page"
              className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/60 hover:bg-emerald-600"
            >
              <FaChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ---------- intro: seal, then a mascot who greets you ---------- */

/** An original circular seal: a ring of text around an hourglass with branching timelines. */
function Seal() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="h-40 w-40 drop-shadow-[0_0_26px_rgba(236,108,12,0.5)] md:h-48 md:w-48"
      aria-hidden="true"
    >
      <defs>
        <path id="sealArc" d="M 100,100 m -70,0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="#ec6c0c" />
      <circle cx="100" cy="100" r="89" fill="none" stroke="#2b1a0f" strokeWidth="2" />
      <circle cx="100" cy="100" r="56" fill="none" stroke="#2b1a0f" strokeWidth="2" />
      <text
        fill="#2b1a0f"
        fontSize="12"
        fontWeight="700"
        fontFamily="ui-monospace, monospace"
        textLength="436"
        lengthAdjust="spacing"
      >
        <textPath href="#sealArc">STUDENT · PORTFOLIO TIMELINE ·</textPath>
      </text>
      {/* hourglass */}
      <rect x="78" y="64" width="44" height="6" rx="3" fill="#2b1a0f" />
      <rect x="78" y="116" width="44" height="6" rx="3" fill="#2b1a0f" />
      <path d="M82 70 H118 C118 86 106 92 102 96 C106 100 118 106 118 116 H82 C82 106 94 100 98 96 C94 92 82 86 82 70 Z" fill="#2b1a0f" />
      {/* branching timelines */}
      <path
        d="M100 122 V132 M100 132 C100 140 84 140 76 148 M100 132 C100 140 116 140 124 148"
        stroke="#2b1a0f"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="76" cy="148" r="3" fill="#2b1a0f" />
      <circle cx="124" cy="148" r="3" fill="#2b1a0f" />
    </svg>
  );
}

/** An original mascot: a friendly hourglass who waves, blinks, and drops sand. */
function Mascot() {
  return (
    <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>
      <svg viewBox="0 0 120 170" className="h-44 w-32 md:h-52 md:w-40" aria-hidden="true">
        {/* legs + shoes */}
        <path d="M50 134 V152 M70 134 V152" stroke="#3b2a1a" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="45" cy="157" rx="10" ry="5" fill="#e8891c" />
        <ellipse cx="75" cy="157" rx="10" ry="5" fill="#e8891c" />

        {/* waving arm */}
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0 32 62; -22 32 62; 0 32 62" dur="1.3s" repeatCount="indefinite" />
          <path d="M32 62 L12 40" stroke="#f5c26b" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="10" cy="38" r="6" fill="#fff7e6" stroke="#f5c26b" strokeWidth="1.5" />
        </g>
        {/* other arm */}
        <path d="M88 62 L106 84" stroke="#f5c26b" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="108" cy="87" r="6" fill="#fff7e6" stroke="#f5c26b" strokeWidth="1.5" />

        {/* caps */}
        <rect x="22" y="10" width="76" height="11" rx="5" fill="#b45309" />
        <rect x="22" y="128" width="76" height="11" rx="5" fill="#b45309" />
        {/* glass */}
        <path
          d="M30 21 H90 C90 56 70 70 66 80 C70 90 90 104 90 128 H30 C30 104 50 90 54 80 C50 70 30 56 30 21 Z"
          fill="rgba(255,240,200,0.22)"
          stroke="#f5c26b"
          strokeWidth="3"
        />
        {/* sand: top, falling stream, bottom pile */}
        <path d="M39 56 H81 C77 64 68 71 66 78 H54 C52 71 43 64 39 56 Z" fill="#f59e0b" />
        <line x1="60" y1="80" x2="60" y2="112" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 4">
          <animate attributeName="stroke-dashoffset" values="0;-14" dur="0.6s" repeatCount="indefinite" />
        </line>
        <path d="M36 128 C40 112 54 106 60 106 C66 106 80 112 84 128 Z" fill="#f59e0b" />

        {/* face */}
        <ellipse cx="49" cy="36" rx="7" ry="9" fill="#fff">
          <animate attributeName="ry" values="9;9;1;9;9" keyTimes="0;0.9;0.93;0.96;1" dur="4s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="71" cy="36" rx="7" ry="9" fill="#fff">
          <animate attributeName="ry" values="9;9;1;9;9" keyTimes="0;0.9;0.93;0.96;1" dur="4s" repeatCount="indefinite" />
        </ellipse>
        <circle cx="51" cy="37" r="3.5" fill="#2b1a0f" />
        <circle cx="69" cy="37" r="3.5" fill="#2b1a0f" />
        <path d="M52 49 Q60 56 68 49" stroke="#2b1a0f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

/**
 * Intro screen: an orange seal with an ENTER button. Clicking it shrinks the
 * seal away and a mascot appears, typing out a greeting in a speech bubble.
 * NEXT moves through the lines, then the screen lifts like a curtain.
 */
function Intro({ onDone }: { onDone: () => void }) {
  const first = NAME.split(" ")[0];
  const lines = [
    "Hi! I'm Sandy, your guide through this timeline.",
    `Every branch ahead is part of ${first}'s journey: projects, a résumé, and a learning journal. Shall we begin?`,
  ];

  const [stage, setStage] = useState<"seal" | "talk">("seal");
  const [line, setLine] = useState(0);
  const [typed, setTyped] = useState(0);
  const text = lines[line];
  const typing = typed < text.length;

  useEffect(() => {
    if (stage !== "talk") return;
    setTyped(0);
    const id = setInterval(() => {
      setTyped((n) => (n < text.length ? n + 1 : n));
    }, 30);
    return () => clearInterval(id);
  }, [stage, line, text]);

  const next = () => {
    if (stage === "seal") {
      setStage("talk");
      return;
    }
    if (typing) {
      setTyped(text.length); // finish the sentence instantly
      return;
    }
    if (line < lines.length - 1) setLine(line + 1);
    else onDone();
  };

  const nextRef = useRef(next);
  useEffect(() => {
    nextRef.current = next;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") nextRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_25%,#4b3220_0%,#2b1a0f_60%,#1b100a_100%)] px-6 text-[#f3e8d6]"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease }}
    >
      <AnimatePresence mode="wait">
        {stage === "seal" ? (
          <motion.div
            key="seal"
            className="flex flex-col items-center text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, y: -30 }}
            transition={{ duration: 0.7, ease }}
          >
            <motion.div animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
              <Seal />
            </motion.div>
            <h1 className={`${display} mt-8 text-3xl tracking-wide md:text-5xl`}>Welcome to my timeline</h1>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.35em] text-[#e8891c]">
              Across every branch
            </p>
            <button
              onClick={next}
              className="mt-8 border border-[#c8742a] px-8 py-2.5 font-[family-name:var(--font-anton,Impact)] text-xs uppercase tracking-[0.3em] text-[#e8891c] transition duration-300 hover:bg-[#e8891c] hover:text-[#2b1a0f] hover:shadow-[0_0_24px_rgba(232,137,28,0.5)]"
            >
              Enter
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="talk"
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="relative mb-5 max-w-xs rounded-xl bg-[#f6efe3] px-4 py-3 text-left font-mono text-xs leading-relaxed text-[#2b1a0f] shadow-lg md:max-w-md md:text-sm">
              {text.slice(0, typed)}
              <span className="ml-0.5 inline-block h-3 w-[2px] animate-pulse bg-[#2b1a0f] align-middle" />
              <span className="absolute -bottom-1.5 left-10 h-3 w-3 rotate-45 bg-[#f6efe3]" />
            </div>
            <Mascot />
            <button
              onClick={next}
              className={`mt-6 border border-[#c8742a] px-7 py-2 font-[family-name:var(--font-anton,Impact)] text-xs uppercase tracking-[0.3em] text-[#e8891c] transition duration-300 hover:bg-[#e8891c] hover:text-[#2b1a0f] ${
                typing ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              {line < lines.length - 1 ? "Next" : "Enter site"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={onDone}
        className="absolute bottom-6 right-6 font-mono text-[10px] uppercase tracking-[0.3em] text-[#f3e8d6]/50 transition hover:text-[#e8891c]"
      >
        Skip intro
      </button>
    </motion.div>
  );
}

/* ---------- page ---------- */

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);
  useEffect(() => {
    if (!loaded) window.scrollTo(0, 0);
    document.body.style.overflow = loaded ? "" : "hidden"; // no scrolling while loading
    return () => {
      document.body.style.overflow = "";
    };
  }, [loaded]);

  const { scrollY } = useScroll();
  const [navHidden, setNavHidden] = useState(false);
  const [navSolid, setNavSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setNavHidden(latest > prev && latest > 120); // hide while scrolling down
    setNavSolid(latest > 40); // add a background once away from the top
  });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const spotlight = useTransform(
    [mx, my],
    ([x, y]) =>
      `radial-gradient(500px circle at ${x}% ${y}%, rgba(52,211,153,0.4), transparent 60%)`
  );

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "nokey">("idle");
  const sendMail = async (e: React.FormEvent) => {
    e.preventDefault();

    // No key yet: fall back to opening a Gmail draft.
    if (!WEB3FORMS_KEY) {
      const subject = encodeURIComponent(`Inquiry from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`,
        "_blank",
        "noopener,noreferrer"
      );
      setStatus("nokey");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio inquiry from ${form.name}`,
          from_name: "Portfolio Website",
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative bg-[#050d09] bg-[radial-gradient(ellipse_at_70%_20%,rgba(52,211,153,0.10),transparent_55%)] bg-fixed">
      <TimelineBackground />
      <TimelineNav />
      <p className="pointer-events-none fixed bottom-4 left-5 z-40 hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-white/35 md:block">
        Click the background to prune a branch
      </p>
      <main className="relative z-10 mx-auto max-w-[1600px] text-white">
        <Cursor />

        <AnimatePresence>
          {!loaded && <Intro onDone={() => setLoaded(true)} />}
        </AnimatePresence>

        <AnimatePresence>
          {journalOpen && <JournalOverlay onClose={() => setJournalOpen(false)} />}
        </AnimatePresence>

        {/* NAV */}
        <motion.nav
          animate={{ y: navHidden ? "-110%" : "0%" }}
          transition={{ duration: 0.35, ease }}
          className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 transition-colors duration-300 md:px-10 ${
            navSolid ? "bg-black/70 backdrop-blur-md" : ""
          }`}
        >
          <div className="hidden gap-8 text-[11px] font-semibold uppercase tracking-widest md:flex">
            {[
              ["about", "About"],
              ["resume", "Résumé"],
              ["projects", "Projects"],
              ["tour", "Tour map"],
              ["gallery", "Gallery"],
              ["contact", "Contact"],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`} className="transition hover:text-emerald-400">
                {label}
              </a>
            ))}
          </div>
          <div className="ml-auto rounded-full bg-black/40 p-1 backdrop-blur">
            <SocialRow size="h-9 w-9" />
          </div>
        </motion.nav>

        {/* HERO */}
        <section
          id="top"
          ref={heroRef}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set(((e.clientX - r.left) / r.width) * 100);
            my.set(((e.clientY - r.top) / r.height) * 100);
          }}
          className="relative flex min-h-screen items-end overflow-hidden px-6 pb-20 md:px-10"
        >
          <motion.div
            style={{ y: bgY }}
            className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-[#0a1a12] to-[#050d09]"
          />
          {/* profile photo on the right, like the reference */}
          <div className="absolute inset-y-0 right-0 w-full md:w-3/5">
            <Photo src={PROFILE_PHOTO} alt={NAME} priority position="40% 50%" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a12] via-[#0a1a12]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050d09] via-transparent to-transparent" />
          </div>
          <motion.div style={{ background: spotlight }} className="absolute inset-0" />

          <motion.div style={{ y: nameY }} className="relative z-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-400">
              {ROLE}
            </p>
            <h1
              className={`${display} text-[clamp(3.25rem,9vw,8rem)] [-webkit-text-stroke:2px_currentColor]`}
            >
              {["Andrew", "Dionisio Ras"].map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{ y: "110%" }}
                    animate={{ y: loaded ? 0 : "110%" }}
                    transition={{ duration: 0.9, delay: 0.35 + i * 0.15, ease }}
                  >
                    {line}
                    {i === 1 && <span className="text-emerald-400">.</span>}
                  </motion.span>
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-300">
              An aspiring developer committed to building clear, reliable, and
              well-designed web applications.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PillButton href="#projects">View projects</PillButton>
              <PillButton href={CV_FILE} download>
                Download CV
              </PillButton>
              <JournalButton onOpen={() => setJournalOpen(true)} />
            </div>
          </motion.div>
        </section>

        {/* TECH MARQUEE */}
        <div className="overflow-hidden border-y border-white/10 py-5">
          <motion.div
            className={`${display} flex w-max gap-12 text-2xl text-white/30`}
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 25, ease: "linear", repeat: Infinity }}
          >
            {Array.from({ length: 2 }).flatMap((_, i) =>
              ["MY PORTFOLIO", "WELCOME", "HELLO WORLD", "MY PORTFOLIO", "WELCOME", "HELLO WORLD"].map(
                (t, k) => (
                  <span key={`${i}-${k}`}>
                    {t} <span className="text-emerald-600">✦</span>
                  </span>
                )
              )
            )}
          </motion.div>
        </div>

        {/* ABOUT + SKILLS */}
        <section id="about" className="px-6 py-24 md:px-10">
          <SlideHeading label="About me">Profile and skills</SlideHeading>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-950 to-black">
                <Photo src={ABOUT_PHOTO} alt={`${NAME} portrait`} position="35% 45%" />
                <PhotoBlend vignette />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className={`${display} mb-4 text-2xl`}>Professional summary</h3>
              <p className="mb-8 text-sm leading-relaxed text-gray-400">
                I am an Information Technology student with a strong interest in
                web development. I aim to build applications that are
                functional, accessible, and thoughtfully designed, and I am
                continually improving my technical skills through coursework,
                personal projects, and industry exposure.
              </p>
              <h3 className={`${display} mb-4 text-2xl`}>Technical skills</h3>
              <div className="space-y-5">
                {skillGroups.map((g) => (
                  <div key={g.group}>
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
                      {g.group}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-gray-200 transition hover:border-emerald-400 hover:bg-emerald-600/20"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* RESUME */}
        <section id="resume" className="px-6 py-24 md:px-10">
          <SlideHeading label="Curriculum vitae">Résumé</SlideHeading>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <div className="space-y-8">
              <h3 className={`${display} text-2xl`}>Education</h3>
              {education.map((e) => (
                <TimelineItem key={e.title} {...e} />
              ))}
              <h3 className={`${display} pt-4 text-2xl`}>Certifications</h3>
              <ul className="space-y-2 border-l-2 border-emerald-600 pl-5 text-sm text-gray-400">
                {certifications.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-8">
              <h3 className={`${display} text-2xl`}>Experience and activities</h3>
              {experience.map((e) => (
                <TimelineItem key={e.title} {...e} />
              ))}
              <div className="pt-4">
                <PillButton href={CV_FILE} download>
                  Download full CV (PDF)
                </PillButton>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="px-6 py-24 md:px-10">
          <SlideHeading label="Selected work">Projects</SlideHeading>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => {
              // with an odd number of projects, center the last card
              const centerLast = projects.length % 2 === 1 && i === projects.length - 1;
              return (
                <div
                  key={p.title}
                  className={centerLast ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)]" : ""}
                >
                  <ProjectCard p={p} index={i} />
                </div>
              );
            })}
          </div>
        </section>

        {/* TOUR MAP */}
        <section id="tour" className="px-6 py-24 md:px-10">
          <SlideHeading label="Industry tour">Cebu tour map</SlideHeading>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-gray-400">
            The companies and institutions visited during the industry tour,
            shown on a miniature of Metro Cebu. Hover over or select a pin to
            view the photographs from each visit.
          </p>
          <div className="mt-10">
            <CebuMap />
          </div>
        </section>

        {/* TOUR GALLERY */}
        <section id="gallery" className="px-6 py-24 md:px-10">
          <SlideHeading label="Photo documentation">Tour gallery</SlideHeading>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tourPhotos.map((t, i) => (
              <Reveal key={t.src} delay={(i % 3) * 0.08}>
                <figure className="group relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-emerald-950 to-black">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                    <Photo src={t.src} alt={t.caption} />
                  </div>
                  <PhotoBlend vignette />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 text-xs leading-relaxed text-gray-200">
                    {t.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          {/* CERTIFICATE OF COMPLETION */}
          <Reveal className="mx-auto mt-20 max-w-2xl text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-400">
              Recognition
            </p>
            <h3 className={`${display} mb-6 text-3xl md:text-4xl`}>
              Certificate of completion<span className="text-emerald-400">.</span>
            </h3>
            <Certificates />
          </Reveal>
        </section>

        {/* CONTACT */}
        <section id="contact" className="px-6 py-24 md:px-10">
          <div className="mx-auto max-w-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12">
            <SlideHeading label="Get in touch">Contact</SlideHeading>
            <form onSubmit={sendMail} className="mt-10 grid gap-6 md:grid-cols-2">
              <label className="text-[11px] font-semibold uppercase tracking-widest">
                Full name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-sm normal-case tracking-normal outline-none transition focus:border-emerald-400"
                />
              </label>
              <label className="text-[11px] font-semibold uppercase tracking-widest">
                Email address
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-sm normal-case tracking-normal outline-none transition focus:border-emerald-400"
                />
              </label>
              <label className="text-[11px] font-semibold uppercase tracking-widest md:col-span-2">
                Message
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-sm normal-case tracking-normal outline-none transition focus:border-emerald-400"
                />
              </label>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="cursor-pointer disabled:cursor-wait disabled:opacity-60"
                >
                  <span className="group inline-flex items-center gap-4 rounded-full bg-emerald-600 py-1.5 pl-6 pr-1.5 text-xs font-bold uppercase tracking-wider">
                    {status === "sending" ? "Sending..." : "Send message"}
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-emerald-600">
                      <FaArrowRight size={12} />
                    </span>
                  </span>
                </button>
                {status === "sent" && (
                  <p className="mt-4 text-sm text-green-400">
                    Thank you. Your message has been sent.
                  </p>
                )}
                {status === "error" && (
                  <p className="mt-4 text-sm text-red-400">
                    Sorry, your message could not be sent. Please try again or email {EMAIL} directly.
                  </p>
                )}
                {status === "nokey" && (
                  <p className="mt-4 text-sm text-gray-400">
                    A Gmail draft opened in a new tab. Press Send there to deliver your message.
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 px-6 py-10 md:px-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} {NAME}. All rights reserved.
            </p>
            <SocialRow />
          </div>
        </footer>
      </main>
    </div>
  );
}