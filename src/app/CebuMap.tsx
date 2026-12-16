"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

/* =====================================================================
   EDIT YOUR COMPANIES HERE
   x = east/west on the map (bigger = more east), z = north/south
   (bigger = more south). Mainland Cebu is x < 2.5, Mactan Island is x > 5.
   Photos: put files in public/photos/tour/ named  <slug>-1.jpg ... <slug>-4.jpg
   ===================================================================== */

type Company = {
  id: string;
  short: string;
  name: string;
  area: string;
  about: string;
  lat: number; // latitude  (Google Maps: right-click a place, click the numbers)
  lon: number; // longitude
  mactan?: boolean; // true if the company is on Mactan Island
  photos: string[];
};

const photosFor = (slug: string, n = 4) =>
  Array.from({ length: n }, (_, i) => `/photos/tour/${slug}-${i + 1}.jpg`);

const TODO_ABOUT =
  "Add 1–2 formal sentences here: what the company does and what you learned during the tour.";

const RAW_COMPANIES: Company[] = [
  {
    id: "mata",
    short: "MATA",
    name: "MATA Technologies Inc.",
    area: "203 Cardoc Building, General Maxilom Ave, Cebu City",
    about:
      "A Cebu-based company specializing in virtual reality maps and virtual tours for tourism and real estate.",
    lat: 10.3122,
    lon: 123.8968,
    photos: [
  "/photos/tour/mata.jpg",
  "/photos/tour/mata1.jpg",
  "/photos/tour/mata2.jpg",
],
  },
  {
    id: "mariosoft",
    short: "Mariosoft",
    name: "Mariosoft Solutions",
    area: "Purok Saging, S. Osmeña Street, Lapu-Lapu City",
    about:
    "Mariosoft Solutions is a software development firm that builds customized business applications and automated information systems, where I learned how their team uses modern frameworks to deliver scalable, workflow-specific software solutions.",
    lat: 10.3118,
    lon: 123.952,
    mactan: true,
   photos: [
  "/photos/tour/mario.jpg",
  "/photos/tour/mario1.jpg",
  "/photos/tour/mario2.jpg",
],
  },
  {
    id: "cubeworks",
    short: "Cubeworks",
    name: "Cubeworks Technology Consulting and Solutions, Inc.",
    area: "Door 7, Ellen's Building, 0775 Jasmin St, Cebu City",
    about: 
    "Cubeworks Technology Consulting and Solutions, Inc. specializes in Industrial IoT, automation, and real-time operational monitoring for utilities and manufacturing, where I learned how they integrate physical sensors with cloud analytics platforms to turn operational data into actionable insights.",
    lat: 10.3228,
    lon: 123.8912,
  photos: [
  "/photos/tour/cubeworks.jpg",
  "/photos/tour/cubeworks1.jpg",
  "/photos/tour/cubeworks2.jpg",
],
  },
  {
    id: "sansan",
    short: "SANSAN",
    name: "SANSAN Global Development Center, Inc.",
    area: "11F, 1 Nito Tower, Archbishop Reyes Avenue, Lahug, Cebu City",
    about: 
    "Sansan Global Development Center, Inc. is the Philippine engineering hub of the Tokyo-based cloud software company Sansan, where I learned how cross-border agile teams build scalable cloud tools for enterprise digital transformation.",
    lat: 10.327,
    lon: 123.9055,
   photos: [
  "/photos/tour/sansan..jpg",
  "/photos/tour/sansan1.jpg",
  "/photos/tour/sansan2.jpg",
],
  },
  {
    id: "rivanit",
    short: "RivanIT",
    name: "Rivan IT Cebu",
    area: "Rivan IT Building, V. Rama Ave, Cebu City",
    about: 
    "RivanIT is an IT training and certification institute specializing in network engineering, Cisco technologies, and cybersecurity, where I learned how hands-on hardware simulations and practitioner-led labs prepare students for industry certifications.",
    lat: 10.3134,
    lon: 123.8851,
    photos: [
  "/photos/tour/rivan1.jpg",
  "/photos/tour/rivan2.jpg",
  "/photos/tour/rivan3.jpg",
],
  },
  {
    id: "pagasa",
    short: "PAGASA",
    name: "PAGASA Visayas Planetarium",
    area: "Mactan Airport Road, Lapu-Lapu City",
    about:
      "A public planetarium operated by PAGASA's Visayas regional division, offering astronomy education and stargazing activities.",
    lat: 10.309,
    lon: 123.977,
    mactan: true,
    photos: [
  "/photos/tour/planetaruim.jpg",
  "/photos/tour/planetarium.jpg",
  "/photos/tour/planetarium2.jpg",
],
  },
];

/* ---------- geography ---------- */

type Pt = [number, number];

// Map center and scale: 1 unit is roughly 1.1 km.
const LON0 = 123.935;
const LAT0 = 10.295;
const S = 95; // units per degree
// The Mactan Channel is only ~1 km wide, so Mactan is shifted east a little
// to keep the channel and bridges visible.
const CHANNEL = 0.9;

const toXZ = (lat: number, lon: number, mactan = false): Pt => [
  (lon - LON0) * S + (mactan ? CHANNEL : 0),
  -(lat - LAT0) * S,
];

const companies = RAW_COMPANIES.map((c) => {
  const [x, z] = toXZ(c.lat, c.lon, c.mactan);
  return { ...c, x, z };
});

// Simplified coastline of Metro Cebu (lat, lon), north to south along the
// east coast, then closed through the inland (west) side.
const MAINLAND_GEO: Pt[] = [
  [10.395, 123.8], [10.395, 123.995], [10.385, 123.98], [10.368, 123.962],
  [10.35, 123.95], [10.335, 123.944], [10.322, 123.94], [10.318, 123.932],
  [10.308, 123.918], [10.2985, 123.9085], [10.292, 123.8995], [10.281, 123.889],
  [10.27, 123.894], [10.26, 123.89], [10.248, 123.866], [10.236, 123.82],
  [10.2253, 123.8],
];
// Simplified outline of Mactan Island (lat, lon).
const MACTAN_GEO: Pt[] = [
  [10.336, 123.949], [10.334, 123.97], [10.331, 123.99], [10.333, 124.015],
  [10.32, 124.0425], [10.295, 124.045], [10.27, 124.02], [10.24, 123.995],
  [10.22, 123.97], [10.235, 123.947], [10.265, 123.942], [10.29, 123.947],
  [10.315, 123.949],
];

const MAINLAND: Pt[] = MAINLAND_GEO.map(([la, lo]) => toXZ(la, lo));
const MACTAN: Pt[] = MACTAN_GEO.map(([la, lo]) => toXZ(la, lo, true));

// Busy areas where buildings are denser and taller.
const CITY_CENTERS: Pt[] = [
  toXZ(10.3111, 123.8914), // Cebu City / Fuente
  toXZ(10.329, 123.906), // Cebu IT Park / Lahug
  toXZ(10.3236, 123.9223), // Mandaue
];
const MACTAN_CENTERS: Pt[] = [
  toXZ(10.3103, 123.9494, true), // Lapu-Lapu City
  toXZ(10.3075, 123.9794, true), // Airport
];

// Bridges: [mainland end, Mactan end] as (lat, lon)
const BRIDGES: { a: Pt; b: Pt; thin?: boolean }[] = [
  { a: [10.335, 123.944], b: [10.335, 123.949] }, // Marcelo Fernan Bridge
  { a: [10.322, 123.94], b: [10.322, 123.949] }, // Mactan-Mandaue Bridge
  { a: [10.264, 123.891], b: [10.254, 123.944], thin: true }, // Cebu-Cordova Link
];

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function inside(poly: Pt[], x: number, z: number) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
}

function landMesh(poly: Pt[], color: number) {
  const shape = new THREE.Shape();
  poly.forEach(([x, z], i) => (i ? shape.lineTo(x, -z) : shape.moveTo(x, -z)));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.5, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);
  return new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ color, roughness: 0.95 })
  );
}

/* ---------- photo with visible fallback ---------- */

function TourImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-emerald-950 to-black p-4 text-center text-[11px] leading-relaxed text-gray-400">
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
      sizes="(max-width: 768px) 100vw, 340px"
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}

function Panel({ c, onClose }: { c: Company; onClose: () => void }) {
  const [i, setI] = useState(0);
  const n = c.photos.length;
  return (
    <div className="border border-white/15 bg-black/85 p-4 backdrop-blur-md">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-400">
            {c.area}
          </p>
          <h3 className="mt-1 text-sm font-semibold leading-snug">{c.name}</h3>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/20 text-[10px] hover:border-emerald-400"
        >
          <FaTimes />
        </button>
      </div>

      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-emerald-950 to-black">
        <TourImage key={c.photos[i]} src={c.photos[i]} alt={`${c.name}, photo ${i + 1}`} />
        <button
          onClick={() => setI((i - 1 + n) % n)}
          aria-label="Previous photo"
          className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-xs hover:bg-emerald-600"
        >
          <FaChevronLeft />
        </button>
        <button
          onClick={() => setI((i + 1) % n)}
          aria-label="Next photo"
          className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-xs hover:bg-emerald-600"
        >
          <FaChevronRight />
        </button>
      </div>

      <div className="mt-2 flex gap-2">
        {c.photos.map((p, k) => (
          <button
            key={p}
            onClick={() => setI(k)}
            aria-label={`Photo ${k + 1}`}
            className={`relative aspect-[4/3] flex-1 overflow-hidden border bg-gradient-to-br from-emerald-950 to-black ${
              k === i ? "border-emerald-400" : "border-white/10"
            }`}
          >
            <TourThumb src={p} />
          </button>
        ))}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-gray-400">{c.about}</p>
    </div>
  );
}

function TourThumb({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="80px"
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}

/* ---------- main component ---------- */

export default function CebuMap() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const activeRef = useRef<string | null>(null);
  const hoverWrapRef = useRef(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const shownId = hover ?? active;
  const shown = companies.find((c) => c.id === shownId) ?? null;

  useEffect(() => {
    const mount = mountRef.current!;
    const wrap = wrapRef.current!;
    let w = mount.clientWidth;
    let h = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 200);
    const HOME = new THREE.Vector3(0, 0, -1.5);
    camera.position.set(15, 15, 20);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(HOME);
    controls.enablePan = false;
    controls.enableZoom = false; // keeps page scrolling smooth
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minPolarAngle = 0.5;
    controls.maxPolarAngle = 1.3;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;
    let interacted = false;
    controls.addEventListener("start", () => {
      interacted = true;
    });

    const fit = () => {
      const aspect = w / h;
      camera.aspect = aspect;
      camera.zoom = Math.min(1, aspect / 1.3);
      camera.updateProjectionMatrix();
    };
    fit();

    /* lights */
    scene.add(new THREE.HemisphereLight(0xe8fff2, 0x05140c, 1.0));
    const sun = new THREE.DirectionalLight(0xffffff, 1.3);
    sun.position.set(8, 16, 6);
    scene.add(sun);
    const glow = new THREE.PointLight(0x34d399, 30, 45);
    glow.position.set(-2, 6, -2);
    scene.add(glow);

    /* water + land */
    const water = new THREE.Mesh(
      new THREE.CylinderGeometry(19, 19, 0.4, 64),
      new THREE.MeshStandardMaterial({ color: 0x0c1a16, roughness: 0.35, metalness: 0.4 })
    );
    scene.add(water);
    scene.add(landMesh(MAINLAND, 0x1c2a22));
    scene.add(landMesh(MACTAN, 0x1c2a22));

    /* bridges across the channel */
    const bridgeMat = new THREE.MeshStandardMaterial({ color: 0x8a8480, roughness: 0.6 });
    BRIDGES.forEach(({ a, b, thin }) => {
      const [ax, az] = toXZ(a[0], a[1]);
      const [bx, bz] = toXZ(b[0], b[1], true);
      const len = Math.hypot(bx - ax, bz - az);
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(len, thin ? 0.05 : 0.08, thin ? 0.12 : 0.22),
        bridgeMat
      );
      m.position.set((ax + bx) / 2, 0.52, (az + bz) / 2);
      m.rotation.y = -Math.atan2(bz - az, bx - ax);
      scene.add(m);
    });

    /* buildings (one instanced mesh) */
    const rand = rng(7);
    type B = { x: number; z: number; w: number; d: number; h: number; red: boolean; tone: number };
    const blds: B[] = [];
    const fill = (poly: Pt[], centers: Pt[], target: number, tall: boolean) => {
      const xs = poly.map((p) => p[0]);
      const zs = poly.map((p) => p[1]);
      const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
      const [z0, z1] = [Math.min(...zs), Math.max(...zs)];
      let made = 0;
      let tries = 0;
      while (made < target && tries < target * 400) {
        tries++;
        const x = x0 + rand() * (x1 - x0);
        const z = z0 + rand() * (z1 - z0);
        if (!inside(poly, x, z)) continue;
        const d = Math.min(...centers.map(([cx, cz]) => Math.hypot(x - cx, z - cz)));
        if (rand() > Math.exp(-d / 4.5)) continue; // denser near the centers
        let hgt = 0.12 + Math.pow(rand(), 2.2) * 0.45;
        if (tall) hgt += Math.max(0, 1 - d / 4) * 1.1 * rand();
        blds.push({
          x, z,
          w: 0.22 + rand() * 0.22,
          d: 0.22 + rand() * 0.22,
          h: hgt,
          red: rand() < 0.07,
          tone: rand(),
        });
        made++;
      }
    };
    fill(MAINLAND, CITY_CENTERS, 340, true);
    fill(MACTAN, MACTAN_CENTERS, 110, false);

    const bGeo = new THREE.BoxGeometry(1, 1, 1);
    const bMat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.1 });
    const bMesh = new THREE.InstancedMesh(bGeo, bMat, blds.length);
    const dummy = new THREE.Object3D();
    const cA = new THREE.Color(0x3b3532);
    const cB = new THREE.Color(0x5e514b);
    const cRed = new THREE.Color(0x059669);
    const tmpC = new THREE.Color();
    blds.forEach((b, i) => {
      dummy.position.set(b.x, 0.5 + b.h / 2, b.z);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.updateMatrix();
      bMesh.setMatrixAt(i, dummy.matrix);
      bMesh.setColorAt(i, b.red ? cRed : tmpC.copy(cA).lerp(cB, b.tone));
    });
    bMesh.instanceMatrix.needsUpdate = true;
    if (bMesh.instanceColor) bMesh.instanceColor.needsUpdate = true;
    scene.add(bMesh);

    /* 3D pin beams + pulsing base */
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const bases: THREE.Mesh[] = [];
    companies.forEach((c) => {
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.5, 8), beamMat);
      beam.position.set(c.x, 0.5 + 0.75, c.z);
      scene.add(beam);
      const base = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), beamMat);
      base.position.set(c.x, 0.55, c.z);
      scene.add(base);
      bases.push(base);
    });

    /* resize + visibility */
    const ro = new ResizeObserver(() => {
      w = mount.clientWidth;
      h = mount.clientHeight;
      renderer.setSize(w, h);
      fit();
    });
    ro.observe(mount);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(mount);

    const onEnter = () => (hoverWrapRef.current = true);
    const onLeave = () => (hoverWrapRef.current = false);
    wrap.addEventListener("pointerenter", onEnter);
    wrap.addEventListener("pointerleave", onLeave);

    /* loop */
    const clock = new THREE.Clock();
    const goal = new THREE.Vector3();
    const step = new THREE.Vector3();
    const v = new THREE.Vector3();
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();

      const a = companies.find((c) => c.id === activeRef.current);
      if (a) goal.set(HOME.x + (a.x - HOME.x) * 0.5, 0, HOME.z + (a.z - HOME.z) * 0.5);
      else goal.copy(HOME);
      step.copy(goal).sub(controls.target).multiplyScalar(0.06);
      controls.target.add(step);
      camera.position.add(step);

      controls.autoRotate = !interacted && !hoverWrapRef.current && !activeRef.current;
      controls.update();

      bases.forEach((b, i) => b.scale.setScalar(1 + 0.25 * Math.sin(t * 3 + i)));

      companies.forEach((c, i) => {
        const el = pinRefs.current[i];
        if (!el) return;
        v.set(c.x, 2.05, c.z).project(camera);
        const px = (v.x * 0.5 + 0.5) * w;
        const py = (-v.y * 0.5 + 0.5) * h;
        el.style.transform = `translate(${px}px, ${py}px) translate(-50%, -100%)`;
        el.style.visibility = v.z < 1 ? "visible" : "hidden";
      });

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointerenter", onEnter);
      wrap.removeEventListener("pointerleave", onLeave);
      controls.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div>
      <div
        ref={wrapRef}
        className="relative h-[72vh] min-h-[520px] overflow-hidden border border-white/10 bg-gradient-to-b from-[#0a1a12] to-[#050d09]"
      >
        {/* 3D canvas */}
        <div ref={mountRef} className="absolute inset-0" />

        {/* pins (positioned every frame from the 3D scene) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {companies.map((c, i) => {
            const on = shownId === c.id;
            return (
              <button
                key={c.id}
                ref={(el) => {
                  pinRefs.current[i] = el;
                }}
                onMouseEnter={() => setHover(c.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(c.id)}
                onBlur={() => setHover(null)}
                onClick={() => setActive(active === c.id ? null : c.id)}
                aria-label={c.name}
                className="pointer-events-auto invisible absolute left-0 top-0 flex flex-col items-center will-change-transform"
              >
                <span
                  className={`mb-1 whitespace-nowrap rounded-full bg-black/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {c.short}
                </span>
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full border-2 text-[11px] font-bold transition ${
                    on
                      ? "scale-125 border-white bg-emerald-600"
                      : "border-emerald-400 bg-black/80 hover:scale-110"
                  }`}
                >
                  {i + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* hint */}
        <p className="pointer-events-none absolute left-4 top-4 text-[10px] font-semibold uppercase tracking-widest text-white/60">
          Drag to rotate · hover or click a pin
        </p>

        {/* info panel */}
        {shown && (
          <div className="absolute inset-x-3 bottom-16 z-20 md:inset-x-auto md:bottom-auto md:right-4 md:top-4 md:w-[340px]">
            <Panel
              key={shown.id}
              c={shown}
              onClose={() => {
                setActive(null);
                setHover(null);
              }}
            />
          </div>
        )}

        {/* legend (also works on touch screens) */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex flex-wrap gap-2">
          {companies.map((c, i) => (
            <button
              key={c.id}
              onMouseEnter={() => setHover(c.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setActive(active === c.id ? null : c.id)}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur transition ${
                shownId === c.id
                  ? "border-emerald-400 bg-emerald-600"
                  : "border-white/20 bg-black/60 hover:border-emerald-400"
              }`}
            >
              <span className="grid h-4 w-4 place-items-center rounded-full bg-white text-[9px] text-black">
                {i + 1}
              </span>
              {c.short}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 text-[11px] text-gray-500">
        Stylized miniature of Metro Cebu with a simplified coastline. Pins are placed from each company's address; the Mactan Channel is widened slightly for visibility.
      </p>
    </div>
  );
}