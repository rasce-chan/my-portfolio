"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  FaArrowRight,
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
const CV_FILE = "photos/Resume.pdf";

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
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-4 w-4 rounded-full bg-red-500 mix-blend-difference md:block"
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
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-red-500">
          {label}
        </p>
      )}
      <motion.h2 style={{ x }} className={`${display} text-4xl md:text-6xl`}>
        {children}
        <span className="text-red-500">.</span>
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
      className="group inline-flex items-center gap-4 rounded-full bg-red-600 py-1.5 pl-6 pr-1.5 text-xs font-bold uppercase tracking-wider text-white"
    >
      {children}
      <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-red-600 transition-transform duration-300 group-hover:translate-x-1">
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
          className={`${size} grid place-items-center rounded-full border border-white/25 text-sm transition hover:border-red-500 hover:bg-red-600`}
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
        whileHover={{ y: -6, borderColor: "#dc2626" }}
        transition={{ duration: 0.25 }}
        className="relative flex h-full flex-col border border-white/10 bg-white/[0.03] p-6"
      >
        <span
          className={`${display} absolute right-5 top-4 text-6xl text-red-600/20`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-red-500">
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
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-5 py-2 text-[11px] font-bold uppercase tracking-wider transition hover:border-red-500 hover:bg-red-600"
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
    <Reveal className="border-l-2 border-red-600 pl-5">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-red-500">
        {period}
      </p>
      <h4 className="mt-1 text-base font-semibold">{title}</h4>
      <p className="text-sm text-gray-400">{place}</p>
      <p className="mt-1 text-sm leading-relaxed text-gray-500">{note}</p>
    </Reveal>
  );
}

/** Full-screen intro: counts 0 to 100, then slides up to reveal the page. */
function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  });

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const controls = animate(0, 100, {
      duration: 2.2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        timer = setTimeout(() => doneRef.current(), 350);
      },
    });
    return () => {
      controls.stop();
      clearTimeout(timer);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#111] p-6 text-white md:p-10"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease }}
    >
      <div className="flex items-start justify-between text-[11px] font-semibold uppercase tracking-[0.3em]">
        <span>{NAME}</span>
        <span className="text-red-500">Portfolio</span>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-gray-400">
          Loading
        </p>
        <p className={`${display} text-[clamp(5rem,20vw,14rem)] tabular-nums`}>
          {count}
          <span className="text-red-500">%</span>
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
        <div className="h-full bg-red-600" style={{ width: `${count}%` }} />
      </div>
    </motion.div>
  );
}

/** Soft gradients that melt a photo into the dark page (red tint + fade to the page color). */
function PhotoBlend({ vignette = false }: { vignette?: boolean }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-red-950/40 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/25 to-transparent" />
      {vignette && (
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#111_100%)]" />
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
            <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.3),transparent_70%)]">
              {/* edges fade into the page; the fade lifts on hover so the whole certificate shows */}
              <div className="absolute inset-0 transition [-webkit-mask-image:radial-gradient(ellipse_at_center,black_72%,transparent_100%)] [mask-image:radial-gradient(ellipse_at_center,black_72%,transparent_100%)] group-hover:[-webkit-mask-image:none] group-hover:[mask-image:none]">
                <CertImage src={c.src} alt={c.title} />
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-400">{c.title}</p>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-red-500">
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
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/30 text-sm hover:border-red-500 hover:bg-red-600"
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

/* ---------- page ---------- */

export default function Home() {
  const [loaded, setLoaded] = useState(false);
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
      `radial-gradient(500px circle at ${x}% ${y}%, rgba(220,38,38,0.4), transparent 60%)`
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
    <div className="bg-[#111]">
      <main className="mx-auto max-w-[1600px] bg-[#111] text-white">
        <Cursor />

        <AnimatePresence>
          {!loaded && <Loader onDone={() => setLoaded(true)} />}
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
              <a key={id} href={`#${id}`} className="transition hover:text-red-500">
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
            className="absolute inset-0 bg-gradient-to-br from-red-950 via-[#1a0909] to-[#111]"
          />
          {/* profile photo on the right, like the reference */}
          <div className="absolute inset-y-0 right-0 w-full md:w-3/5">
            <Photo src={PROFILE_PHOTO} alt={NAME} priority position="40% 50%" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a0909] via-[#1a0909]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
          </div>
          <motion.div style={{ background: spotlight }} className="absolute inset-0" />

          <motion.div style={{ y: nameY }} className="relative z-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-red-500">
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
                    {i === 1 && <span className="text-red-500">.</span>}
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
                    {t} <span className="text-red-600">✦</span>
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
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-red-900 via-red-950 to-black">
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
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-red-500">
                      {g.group}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-gray-200 transition hover:border-red-500 hover:bg-red-600/20"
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
              <ul className="space-y-2 border-l-2 border-red-600 pl-5 text-sm text-gray-400">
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
                <figure className="group relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-red-950 to-black">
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
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-red-500">
              Recognition
            </p>
            <h3 className={`${display} mb-6 text-3xl md:text-4xl`}>
              Certificate of completion<span className="text-red-500">.</span>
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
                  className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-sm normal-case tracking-normal outline-none transition focus:border-red-500"
                />
              </label>
              <label className="text-[11px] font-semibold uppercase tracking-widest">
                Email address
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-sm normal-case tracking-normal outline-none transition focus:border-red-500"
                />
              </label>
              <label className="text-[11px] font-semibold uppercase tracking-widest md:col-span-2">
                Message
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full border-b border-white/20 bg-transparent py-2 text-sm normal-case tracking-normal outline-none transition focus:border-red-500"
                />
              </label>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="cursor-pointer disabled:cursor-wait disabled:opacity-60"
                >
                  <span className="group inline-flex items-center gap-4 rounded-full bg-red-600 py-1.5 pl-6 pr-1.5 text-xs font-bold uppercase tracking-wider">
                    {status === "sending" ? "Sending..." : "Send message"}
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-red-600">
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