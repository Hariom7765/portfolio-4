export interface Category {
  id: string;
  name: string;
  slug: string;
  color: string;
  countText: string;
  count: number;
  description: string;
  stack: string[];
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  categoryColor: string;
  summary: string;
  description: string;
  role: string;
  architecture: string;
  runtime: string;
  tags: string[];
  specs: {
    label: string;
    value: string;
  }[];
  thumbnailType: "cart" | "voice" | "unity" | "queue" | "godot";
  status: "PRODUCTION" | "SIH WINNER" | "FIRST PLACE" | "VERIFIED" | "STABLE";
  repoUrl: string;
  demoUrl: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "unity-3d",
    name: "UNITY / 3D",
    slug: "unity-3d",
    color: "#aa88ff",
    countText: "03 BUILDS",
    count: 3,
    description: "Real-time 3D simulation, custom shader pipelines, and gameplay physics.",
    stack: ["Unity 6", "C#", "HLSL", "PhysX"],
  },
  {
    id: "godot-2d",
    name: "GODOT / 2D",
    slug: "godot-2d",
    color: "#ff4444",
    countText: "02 BUILDS",
    count: 2,
    description: "Frame-accurate 2D platforming, deterministic state machines, and tile engines.",
    stack: ["Godot 4", "GDScript", "TileMap", "AABB"],
  },
  {
    id: "nextjs-react",
    name: "NEXT.JS / REACT",
    slug: "nextjs-react",
    color: "#22b2ff",
    countText: "04 APPS",
    count: 4,
    description: "Production web applications, server components, and edge concurrency models.",
    stack: ["Next.js 15", "TypeScript", "React 19", "Tailwind CSS"],
  },
  {
    id: "hackathons",
    name: "HACKATHONS",
    slug: "hackathons",
    color: "#22e277",
    countText: "05 AWARDS",
    count: 5,
    description: "National hackathon winning prototypes executed within strict 36h to 48h windows.",
    stack: ["Smart India Hackathon", "FastAPI", "Full-Stack Rapid Prototyping"],
  },
  {
    id: "ui-design",
    name: "UI / DESIGN",
    slug: "ui-design",
    color: "#ff66cc",
    countText: "06 SYSTEMS",
    count: 6,
    description: "Strict neo-brutalist systems, pixel grids, retro arcade HUDs, and mechanical UX.",
    stack: ["Figma", "Design Tokens", "CSS Layout", "Component Architecture"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "local-cart-ai",
    title: "Local Cart AI (Next.js)",
    slug: "local-cart-ai",
    category: "Next.js / React",
    categoryColor: "#22b2ff",
    summary: "Client-side on-device catalog search and cart intelligence running without cloud latency.",
    description:
      "A client-side recommendation engine running vector lookups directly in the browser via WebAssembly and IndexedDB. Removes cloud API roundtrips for search ranking and cart affinity scoring while keeping user telemetry strictly on-device.",
    role: "Lead Full-Stack Architect",
    architecture: "Next.js App Router, WebAssembly Vector Search, Client-Side IndexedDB Persistence",
    runtime: "Vercel Edge / Browser Client",
    tags: ["NEXT.JS", "TYPESCRIPT", "INDEXEDDB", "WASM", "VECTOR SEARCH", "CLIENT-FIRST"],
    specs: [
      { label: "FRAMEWORK", value: "Next.js 15 (App Router)" },
      { label: "INDEX LATENCY", value: "< 4.2ms Local Lookup" },
      { label: "PERSISTENCE", value: "IndexedDB + Structured Clone" },
      { label: "CLOUD DEPENDENCY", value: "0% External Invocations" },
    ],
    thumbnailType: "cart",
    status: "PRODUCTION",
    repoUrl: "https://github.com/developer/local-cart-ai",
    demoUrl: "https://local-cart-ai.vercel.app",
  },
  {
    id: "bolisetu-sih",
    title: "BoliSetu (Smart India Hackathon)",
    slug: "bolisetu",
    category: "Hackathons",
    categoryColor: "#22e277",
    summary: "National hackathon winning multilingual speech-to-action pipeline for vernacular public tenders.",
    description:
      "Engineered during the Smart India Hackathon grand finale to eliminate language barriers in rural procurement systems. Integrates real-time speech tokenization with automated entity recognition across Indian vernacular dialects with offline fallback buffering.",
    role: "Core Systems Engineer & AI Pipeline Lead",
    architecture: "Python FastAPI, WebSocket Audio Streaming, Vernacular Acoustic Models, React Frontend",
    runtime: "Containerized Microservices / Linux",
    tags: ["SMART INDIA HACKATHON", "FASTAPI", "PYTHON", "WEBSOCKET", "NLP", "VERIFIED WINNER"],
    specs: [
      { label: "HACKATHON", value: "Smart India Hackathon (Grand Finale Winner)" },
      { label: "STREAM PROTOCOL", value: "Full-Duplex WebSocket PCM Audio" },
      { label: "INFERENCE PIPELINE", value: "Acoustic Dialect Classifier" },
      { label: "JURY VERDICT", value: "National Category 1st Place" },
    ],
    thumbnailType: "voice",
    status: "SIH WINNER",
    repoUrl: "https://github.com/developer/bolisetu-sih",
    demoUrl: "https://bolisetu-portal.internal",
  },
  {
    id: "unity-hackathon-winner",
    title: "Unity Hackathon Winner (C#)",
    slug: "unity-hackathon-winner",
    category: "Unity / 3D",
    categoryColor: "#aa88ff",
    summary: "High-cadence 3D procedural arena combat prototype built and awarded top honors in 36 hours.",
    description:
      "A fast-paced arena battle system written in C# on Unity 6. Features custom spatial partitioning for collision queries, HLSL vertex displacement shaders for retro CRT effects, and deterministic navmesh agents optimized for solid 60 FPS output.",
    role: "Solo Engine Programmer & Technical Artist",
    architecture: "Unity 6 URP, C# ScriptableObjects, Custom HLSL Shaders, NavMesh Surface baking",
    runtime: "Windows x64 / WebGL Native Build",
    tags: ["UNITY 6", "C#", "HLSL SHADERS", "NAVMESH", "3D PHYSICS", "HACKATHON WINNER"],
    specs: [
      { label: "GAME ENGINE", value: "Unity 6 (URP Pipeline)" },
      { label: "PHYSICS", value: "Custom RigidBody Velocity Resolvers" },
      { label: "FRAME TARGET", value: "Deterministic 60.0 FPS" },
      { label: "AWARD", value: "1st Place Game Jam Jury Selection" },
    ],
    thumbnailType: "unity",
    status: "FIRST PLACE",
    repoUrl: "https://github.com/developer/unity-arena-hackathon",
    demoUrl: "https://itch.io/unity-hackathon-winner",
  },
  {
    id: "smart-queue-slot-booking",
    title: "Smart Queue Slot Booking System (Next.js/Vercel)",
    slug: "smart-queue-slot-booking",
    category: "Next.js / React",
    categoryColor: "#22b2ff",
    summary: "High-concurrency time-slot reservation system with atomic transactional locking on edge infrastructure.",
    description:
      "Eliminates race conditions and slot double-booking during sudden traffic spikes. Implements optimistic locking mechanisms backed by Redis queues and PostgreSQL transactions, serving dynamic availability calendars under sub-10ms edge caching.",
    role: "Backend & Systems Architect",
    architecture: "Next.js App Router, Vercel Edge Functions, PostgreSQL, Redis Atomic Locks",
    runtime: "Vercel Edge Network",
    tags: ["NEXT.JS", "VERCEL EDGE", "POSTGRESQL", "REDIS", "ATOMIC TRANSACTIONS", "HIGH CONCURRENCY"],
    specs: [
      { label: "DEPLOYMENT", value: "Vercel Global Edge Runtime" },
      { label: "CONCURRENCY LOCK", value: "Atomic Redis Token Bucket" },
      { label: "DOUBLE BOOK RISK", value: "0.00% Verified By Stress Testing" },
      { label: "RESPONSE TIME", value: "8.4ms P99 Edge Resolution" },
    ],
    thumbnailType: "queue",
    status: "PRODUCTION",
    repoUrl: "https://github.com/developer/smart-queue-booking",
    demoUrl: "https://smart-queue-system.vercel.app",
  },
  {
    id: "godot-2d-platformer",
    title: "Godot 2D Platformer (GDScript)",
    slug: "godot-2d-platformer",
    category: "Godot / 2D",
    categoryColor: "#ff4444",
    summary: "Frame-accurate retro platforming engine featuring coyote timing, input buffering, and tile mechanics.",
    description:
      "A complete 2D platforming core engineered in Godot 4 using GDScript. Built with strict arcade mechanics: 6-frame jump buffering, 4-frame coyote time, hierarchical state machines for player states, and modular tilemap chunk loaders.",
    role: "Lead Gameplay & Systems Programmer",
    architecture: "Godot 4, GDScript 2.0, Finite State Machine, Dual-Grid TileMap System",
    runtime: "Godot 4 Native / HTML5 Export",
    tags: ["GODOT 4", "GDSCRIPT", "CUSTOM PHYSICS", "STATE MACHINE", "PIXEL PERFECT", "ARCADE CORE"],
    specs: [
      { label: "ENGINE VERSION", value: "Godot Engine 4.3 Stable" },
      { label: "INPUT BUFFER", value: "6 Frames Deterministic Queue" },
      { label: "COYOTE TIME", value: "4 Frames Edge Grace Window" },
      { label: "COLLISION SOLVER", value: "Pixel-Aligned KinematicBody2D" },
    ],
    thumbnailType: "godot",
    status: "STABLE",
    repoUrl: "https://github.com/developer/godot-2d-platformer",
    demoUrl: "https://itch.io/godot-platformer-demo",
  },
];
