import { Icons } from "@/components/icons";
import {
  Award,
  BriefcaseIcon,
  CpuIcon,
  FileTextIcon,
  FolderGit2Icon,
  HomeIcon,
  LayersIcon,
  MailIcon,
  NotebookIcon,
  UserIcon,
} from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Csharp } from "@/components/ui/svgs/csharp";

export const RESUME_URL = "/resume.pdf";

export const DATA = {
  name: "Aravind Govindhasamy",
  initials: "AG",
  url: "https://aravind-govindhasamy.github.io",
  location: "Coimbatore, Tamil Nadu, India",
  locationLink: "https://www.google.com/maps/place/Coimbatore",
  role: "Full Stack Developer | IoT & RFID Systems",
  tagline:
    "I connect real hardware to working software: RFID readers, GPS trackers and kiosks, and the APIs, dashboards and apps behind them.",
  description:
    "Full-stack developer with 4 years of experience connecting RFID readers, GPS trackers and kiosks to the APIs, dashboards and apps behind them.",
  summary:
    `I'm a full-stack developer who works where software meets hardware. At [Semicon Media](https://www.circuitdigest.cloud/), I'm the main developer of Circuit Digest Cloud, a free IoT platform for makers: device telemetry, GPS tracking, alerts and computer vision APIs, built with FastAPI, MQTT and React.

Before that, I piloted an RFID gate and rolled out IT asset tracking to 1,800+ endpoints at PSGR Krishnammal College. I also spent 2.5 years at 2CQR Automation, connecting RFID readers and kiosks to library systems across 20+ university sites, mostly in C# and .NET.

I'm now doing a part-time PhD on RFID-enabled systems. You can read the [case studies](/case-studies) or [download my resume](${RESUME_URL}).`,
  avatarUrl: "/me.webp",
  skills: [
    {
      category: "IoT & Integration",
      items: [
        { name: "MQTT", icon: undefined },
        { name: "RFID", icon: undefined },
        { name: "SIP2 Protocol", icon: undefined },
        { name: "ERPNext / Frappe", icon: undefined },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Python", icon: Python },
        { name: "FastAPI", icon: undefined },
        { name: "C# / .NET", icon: Csharp },
        { name: "Node.js", icon: Nodejs },
        { name: "REST APIs", icon: undefined },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React", icon: ReactLight },
        { name: "Next.js", icon: undefined },
        { name: "TypeScript", icon: Typescript },
      ],
    },
    {
      category: "Data & Systems",
      items: [
        { name: "PostgreSQL", icon: Postgresql },
        { name: "SQL Server", icon: undefined },
        { name: "MySQL", icon: undefined },
        { name: "Linux", icon: undefined },
        { name: "Git", icon: undefined },
      ],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home", hideOnMobile: false },
    { href: "/#about", icon: UserIcon, label: "About", hideOnMobile: true },
    { href: "/#work", icon: BriefcaseIcon, label: "Experience", hideOnMobile: true },
    { href: "/projects", icon: FolderGit2Icon, label: "Projects", hideOnMobile: false },
    // Desktop only: the mobile dock is already full; the home section links here.
    { href: "/case-studies", icon: LayersIcon, label: "Case Studies", hideOnMobile: true },
    { href: "/#skills", icon: CpuIcon, label: "Skills", hideOnMobile: true },
    { href: "/#contact", icon: MailIcon, label: "Contact", hideOnMobile: false },
    { href: "/blog", icon: NotebookIcon, label: "Blog", hideOnMobile: true },
    { href: "/credentials", icon: Award, label: "Credentials", hideOnMobile: false },
    { href: RESUME_URL, icon: FileTextIcon, label: "Resume", hideOnMobile: false },
  ],
  contact: {
    email: "aravindapg06@gmail.com",
    tel: "+91 93616 21891",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/aravind-govindhasamy",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/aravind-govindhasamy",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://twitter.com/aravindapg06",
        icon: Icons.x,
        navbar: false,
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://api.whatsapp.com/send?phone=919361621891",
        icon: Icons.whatsapp,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:aravindapg06@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Semicon Media Pvt Ltd",
      href: "https://www.circuitdigest.cloud/",
      badges: [],
      location: "Coimbatore, India",
      title: "Full Stack Developer",
      logoUrl: "/logos/semicon-media.webp",
      start: "Dec 2025",
      end: "Present",
      description:
        "Build and maintain Circuit Digest Cloud, including FastAPI services, PostgreSQL (Supabase), MQTT telemetry ingestion, device provisioning, and React dashboards. Developed GeoLinker GPS tracking with polygon geofencing, route history, and live maps. Integrated computer vision APIs for ANPR, helmet, object, and face detection alongside WebRTC video. Implemented Razorpay webhooks, Airtel M2M SIM lifecycle workflows, and Google Home OAuth integration. Deploy and monitor the platform on DigitalOcean using GitHub Actions and Sentry.",
    },
    {
      company: "BUDE Global",
      href: "https://www.budeglobal.in/",
      badges: ["Founder & Lead Developer", "Open-Source Initiative"],
      location: "Dell PowerEdge T40 Homelab",
      title: "Founder & Lead Developer — Open-Source Platform Initiative",
      logoUrl: "/logos/budeglobal.webp",
      start: "2025",
      end: "Present",
      description:
        "Run an independent open-source initiative for building and self-hosting practical business tools on a Dell PowerEdge T40 with Cloudflare Tunnel and Nginx. Projects include a Next.js and Payload CMS website, an ERPNext/Frappe backend, RFID inventory and field-work mobile apps, and a multi-vendor marketplace suite.",
    },
    {
      company: "PSGR Krishnammal College for Women",
      href: "https://www.psgrkcw.ac.in/",
      badges: [],
      location: "Coimbatore, India",
      title: "ERP Assistant Programmer & Systems Engineer",
      logoUrl: "/logos/psgrkcw.webp",
      start: "Oct 2024",
      end: "Nov 2025",
      description:
        "Built and piloted an RFID smart campus gate system with synchronized camera snapshots and developed a shared ID-card tagging module for HF, UHF, and QR credentials. Expanded GLPI inventory coverage across 1,800+ physical endpoints with FusionInventory, administered the college's Open Journal Systems publishing portal, and built SQL reports for daily movement and asset data. Also mentored and guided two batches of PG final-year students (around 8 in total) during their internships.",
    },
    {
      company: "2CQR Automation Private Limited",
      href: "https://2cqr.com/",
      badges: [],
      location: "Coimbatore, India",
      title: "Software Developer - IoT, RFID & Enterprise Systems",
      logoUrl: "/logos/2cqr.webp",
      start: "Nov 2022",
      end: "Oct 2024",
      description:
        "Built, deployed, and supported RFID library and enterprise software across 20+ university client sites. Connected RFID gates and kiosks with INFLIBNET SOUL, KOHA, AutoLib, and eGranthalaya through database and SIP2 integrations. Developed iSmartShelf and Smart Return DropBox systems using H002/H003 readers, ISO 28560 data models, optical sensors, and Razorpay. Also worked on retail ERP and attendance systems and diagnosed 150+ production issues involving UID/CSN conversion, RS-232 timeouts, SQL deadlocks, and offline synchronization.",
    },
    {
      company: "2CQR Automation Private Limited",
      href: "https://2cqr.com/",
      badges: [],
      location: "Coimbatore, India",
      title: ".NET Developer Intern",
      logoUrl: "/logos/2cqr.webp",
      start: "May 2022",
      end: "Oct 2022",
      description:
        "Six-month internship through campus placement, leading to a full-time developer role. Worked in C#, .NET, ASP.NET, and SQL Server on desktop and web modules for library automation, and helped integrate RFID readers with C# desktop applications, REST API endpoints, and hardware testing.",
    },
  ],
  education: [
    {
      school: "PSG College of Arts & Science, Coimbatore",
      href: "https://www.psgcas.ac.in/",
      degree: "Ph.D. in Computer Science (Part-Time) - Research area: RFID-enabled systems",
      logoUrl: "/logos/psgcas.webp",
      start: "2026",
      end: "Present",
    },
    {
      school: "Sri Ramakrishna Mission Vidyalaya College of Arts and Science, Coimbatore",
      href: "https://www.srmvcas.edu.in/",
      degree: "Master of Computer Application - First Class with Distinction, CGPA 8.0",
      logoUrl: "/logos/srmvcas.webp",
      start: "2022",
      end: "2024",
    },
    {
      school: "Sri Ramakrishna Mission Vidyalaya College of Arts and Science, Coimbatore",
      href: "https://www.srmvcas.edu.in/",
      degree: "Bachelor of Computer Science - First Class, CGPA 7.46",
      logoUrl: "/logos/srmvcas.webp",
      start: "2019",
      end: "2022",
    },
  ],
  // "featured" projects show on the home page; /projects lists them all, in this order.
  projects: [
    {
      title: "Ghost Companion",
      href: "https://ghost.budeglobal.in/",
      dates: "Dec 2026",
      active: true,
      featured: true,
      role: "ESP32 companion, Jetson voice pipeline and rover integration",
      description:
        "A desk companion that understands 359 phrases offline and sends open-ended questions to a Jetson Orin NX. I connected it to a six-wheel rover through Rover Lab, keeping the game’s emergency stop and speed limit in the loop. We tested voice commands and touch-to-stop with the wheels off the ground. The website walks through 46 screens across two builds.",
      technologies: ["ESP32-S3", "ESP-IDF", "Jetson Orin NX", "Whisper", "Qwen3-VL", "Piper", "MQTT", "React"],
      links: [
        { type: "Build story", href: "/blog/the-ghost-that-learned-to-drive/", icon: <NotebookIcon className="size-3" /> },
        { type: "Website", href: "https://ghost.budeglobal.in/", icon: <Icons.globe className="size-3" /> },
        { type: "Build log", href: "https://github.com/aravind-govindhasamy/gfg-codex-build-log", icon: <FolderGit2Icon className="size-3" /> },
      ],
      image: "/blog/the-ghost-that-learned-to-drive/rover-screens.png",
      video: "",
    },
    {
      title: "Circuit Digest Cloud - IoT Platform",
      href: "https://www.circuitdigest.cloud/",
      dates: "Dec 2025 - Present",
      active: true,
      featured: true,
      // TODO(aravind): add verified metrics (device count, users, uptime) when available
      role: "Main developer - backend, dashboards, integrations, deployment",
      description:
        "A free IoT cloud for makers, live today. Devices report over MQTT, on Wi-Fi or cellular; the platform turns that into dashboards, GPS maps with geofences, and alerts by email, SMS or WhatsApp. It also offers computer vision APIs, Google Home control and an AI assistant that can query a user's own devices.",
      technologies: [
        "FastAPI",
        "MQTT",
        "Supabase (PostgreSQL)",
        "React",
        "WebRTC",
        "DigitalOcean",
        "Sentry",
        "Razorpay",
        "OAuth 2.0",
        "Airtel M2M SIM APIs",
      ],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/circuit-digest-cloud",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "Website",
          href: "https://www.circuitdigest.cloud/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/circuit-digest-cloud.webp",
      video: "",
    },
    {
      title: "Bude Suite - Four Offline-First Apps for ERPNext",
      href: "https://www.budeglobal.in/products/bude-mobile-suite",
      dates: "Oct 2025 - Present",
      active: true,
      featured: true,
      role: "Sole developer - four Flutter apps, the Frappe API layer, the pilot server",
      description:
        "Inventory, HR, Sales and Helpdesk apps for people who work away from a desk. Work is saved on the phone first and syncs to standard ERPNext records when the signal returns. Released as Android APKs with live web demos on a pilot server; RFID scanning is tested against a demo reader, not yet on vendor hardware.",
      technologies: ["Flutter", "Dart", "Riverpod", "Hive", "ERPNext v16", "Frappe", "Python", "Kotlin"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/bude-suite",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "Inventory Demo",
          href: "https://demo-stock.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "HR Demo",
          href: "https://demo-hr.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Sales Demo",
          href: "https://demo-sales.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Helpdesk Demo",
          href: "https://demo-helpdesk.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Download APK",
          href: "https://github.com/BUDEGlobalEnterprise/bude-suite/releases/tag/v2026.9.1",
          icon: <Icons.download className="size-3" />,
        },
        {
          type: "Backend Source",
          href: "https://github.com/BUDEGlobalEnterprise/bude-suite",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/bude-suite.webp",
      video: "",
    },
    {
      title: "RFID Campus Gate - PSGR Krishnammal College",
      href: "",
      dates: "Oct 2024 - Nov 2025",
      active: false,
      featured: true,
      role: "End to end - vendor selection, reader installation, software, testing",
      description:
        "A gate that records students as they walk through, without anyone stopping to tap a card, on a campus where about 10,000 pass each day. I tested readers from three vendors, wrote the C# agent that filters repeat reads and attaches a camera frame, and traced missing reads to aluminium ID card holders. It stayed a pilot: equipping the gate cost too much.",
      technologies: ["C#", "UHF RFID", "SQL Server", "Metabase"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/psgr-kcw",
          icon: <LayersIcon className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "iSmartShelf & Automated DropBox RFID Suite",
      href: "",
      dates: "Aug 2023 - May 2024",
      active: false,
      featured: true,
      role: "Lead Systems & Hardware Integration Developer - Reader SDK, SIP2, Razorpay",
      description:
        "Hardware and software that let library patrons borrow and return books on their own, deployed at university libraries through 2CQR. Connects UHF and HF readers (H002/H003), patron card sensing and mechanical book return to the library system over SIP2, with overdue fines paid through Razorpay.",
      technologies: [
        "C#",
        ".NET",
        "RFID (H002/H003)",
        "SIP2 Protocol",
        "Razorpay",
        "MSSQL",
        "Serial Communication",
      ],
      links: [
      ],
      image: "/projects/library-dropbox.webp",
      video: "",
    },
    {
      title: "BUDE MADE - Custom Multi-Vendor Marketplace Suite",
      href: "https://shop.budeglobal.in/",
      dates: "Dec 2025 - Present",
      active: true,
      featured: true,
      role: "Full-Stack Developer - marketplace backend, seller studio, Next.js shop",
      description:
        "A pre-launch marketplace for local makers. Buyers can purchase a finished product, or post a request and compare private quotes. Both paths end in one order engine with an audit trail. A single Frappe app is the system of record, with a Vue 3 seller studio and a Next.js shop on top.",
      technologies: ["Frappe 16", "Python", "MariaDB", "Redis", "Vue 3", "Next.js 16", "Nginx", "Cloudflare Tunnels"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/bude-made",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "Consumer Store",
          href: "https://shop.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/bude-made-marketplace.webp",
      video: "",
    },
    {
      title: "FastAPI Supabase Starter - SaaS Starter Kit",
      href: "https://starter.budeglobal.in/",
      dates: "Oct 2026 - Present",
      active: true,
      featured: true,
      role: "Creator - backend, database security, frontend, sales page",
      description:
        "A commercial SaaS starter kit built on a fork of Tiangolo's full-stack FastAPI template, rebuilt on Supabase Auth and Postgres Row Level Security. Every request runs as the user, whether it comes from the web app, an API key or an MCP client. Includes SMS and WhatsApp sign-in codes, roles and organizations, Stripe and Razorpay webhooks, a Gemini assistant served as an MCP server, an admin console and white-label branding. 36 API tests run against a real Supabase in CI, including privilege-escalation attempts.",
      technologies: [
        "FastAPI",
        "Supabase (PostgreSQL RLS)",
        "React 19",
        "TanStack",
        "shadcn/ui",
        "Stripe",
        "Razorpay",
        "MSG91",
        "Gemini + MCP",
      ],
      links: [
        {
          type: "Website",
          href: "https://starter.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Blog Post",
          href: "/blog/fastapi-starter-worth-paying-for",
          icon: <NotebookIcon className="size-3" />,
        },
      ],
      image: "/projects/fastapi-supabase-starter.webp",
      video: "",
    },
    {
      title: "BUDE Global Enterprise Platform & CMS",
      href: "https://www.budeglobal.in/",
      dates: "2025 - Present",
      active: true,
      role: "Founder & Full-Stack Developer - Next.js 16, Payload CMS 3, PostgreSQL",
      description:
        "Flagship website for BUDE Global, built with Next.js 16 and Payload CMS 3. It includes multi-locale pre-rendered routes, Lexical rich-text editing, Better-Auth security, and automated deployment to an on-premise Dell PowerEdge T40 server.",
      technologies: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Payload CMS 3",
        "PostgreSQL",
        "Tailwind CSS",
        "Cloudflare Tunnels",
      ],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/one-server-platform",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "Website",
          href: "https://www.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/bude-global.webp",
      video: "",
    },
    {
      title: "BUDE Enterprise Resource Planning (ERPCore)",
      href: "https://erp1.budeglobal.in/",
      dates: "2025 - Present",
      active: true,
      role: "System Administrator & Developer - ERPNext v16, Frappe, MariaDB, Redis",
      description:
        "Self-hosted ERPNext v16 on the Dell PowerEdge T40. It holds the accounting, procurement, asset and role-permission records, and exposes the REST APIs behind the four Bude mobile apps.",
      technologies: [
        "ERPNext v16",
        "Frappe Framework",
        "Python 3",
        "MariaDB",
        "Redis",
        "Nginx",
        "Linux systemd",
      ],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/one-server-platform",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "ERP Backend",
          href: "https://erp1.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Mobile Suite",
          href: "https://www.budeglobal.in/products/bude-mobile-suite",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/bude-erp.webp",
      video: "",
    },
    {
      title: "Daily Tech News Buddy",
      href: "https://news.budeglobal.in/",
      dates: "Apr 2026 - Jul 2026",
      active: true,
      description:
        "AI-powered daily tech news companion deployed on BUDE Global infrastructure (news.budeglobal.in) and built with Google AI Studio - fetches and summarizes the day's tech headlines using the Gemini API.",
      technologies: ["React", "Vite", "Express", "TypeScript", "Firebase", "Gemini API", "Google AI Studio", "Cloudflare Tunnels"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/daily-tech-news-buddy",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "Website",
          href: "https://news.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/aravind-govindhasamy/Daily-Tech-News-Buddy",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/daily-news.webp",
      video: "",
    },
    {
      title: "Bude Global Neuro-Chain",
      href: "https://invent.budeglobal.in/",
      dates: "Jan 2026 - Jun 2026",
      active: true,
      description:
        "An explorable map of how inventions depend on each other, from fire to AGI: 715 inventions and 1,817 links drawn on a 2D canvas. You can pan and zoom by hand gesture through a webcam, with hand tracking running in a Web Worker. Open source, with eight outside contributors.",
      technologies: ["React 19", "JavaScript", "Canvas 2D", "MediaPipe Hands", "Web Workers", "Vite"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/neuro-chain",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "Website",
          href: "https://invent.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/BUDEGlobalEnterprise/bude-global-neuro-chain-react",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/neuro-chain.webp",
      video: "",
    },
    {
      title: "BUDE Global - Tech Presentations",
      href: "https://ppt.budeglobal.in/",
      dates: "Nov 2025 - Present",
      active: true,
      description:
        "A presentations site where every slide deck is a JSON file checked against a schema before it ships. It started on Reveal.js and is now a Next.js static site that exports any deck to PowerPoint, PDF or Word.",
      technologies: ["Next.js 15", "React 19", "TypeScript", "Zod", "pptxgenjs", "Cloudflare Pages"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/tech-presentations",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "Website",
          href: "https://ppt.budeglobal.in/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/BUDEGlobalEnterprise/bude-global-tech-presentations",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/tech-presentations.webp",
      video: "",
    },
    {
      title: "Journal Management System - AAR PSGRKCW",
      href: "https://journalpaper.psgrkcw.ac.in/index.php/aar-psgrkcw",
      dates: "Oct 2024 - Nov 2025",
      active: true,
      role: "Implementation & administration - OJS deployment, editorial workflow",
      description:
        "Implemented a complete Journal Management System for PSGR Krishnammal College for Women (Annals of Arts Research) supporting the full editorial workflow - submission, peer review, editorial decisions, and publication with author/reviewer/editor role-based access. Deployed end-to-end on a secure Linux server and trained editorial staff.",
      technologies: ["OJS (Open Journal Systems)", "PHP", "MySQL", "Linux"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/psgr-kcw",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "Website",
          href: "https://journalpaper.psgrkcw.ac.in/index.php/aar-psgrkcw",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/journal-management.webp",
      video: "",
    },
    {
      title: "GLPI - IT Asset Tracking System",
      href: "http://glpi.grgeducation.com/",
      dates: "Oct 2024 - Nov 2025",
      active: true,
      role: "Implementation & customization - deployment, agents, dashboards",
      description:
        "Customized and deployed GLPI (open-source IT asset management) to automate inventory tracking across 1800+ systems with real-time updates, FusionInventory auto-discovery across departments, helpdesk ticketing integrated with asset records, and custom dashboards for institutional reporting at GRG Education.",
      technologies: ["GLPI", "PHP", "MySQL", "Linux", "FusionInventory Agent"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/psgr-kcw",
          icon: <LayersIcon className="size-3" />,
        },
        {
          type: "Website",
          href: "http://glpi.grgeducation.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/glpi-asset-tracking.webp",
      video: "",
    },
    {
      title: "BulkDBBackup NodeJS MySQL",
      href: "",
      dates: "Jun 2024 - Sep 2024",
      active: false,
      description:
        "MySQL backup script that backs up all user databases from a MySQL server with scheduling, error handling for backup integrity, and detailed logging of backup activities.",
      technologies: ["Node.js", "MySQL"],
      links: [],
      image: "/projects/bulk-db-backup.webp",
      video: "",
    },
    {
      title: "Jewellery RFID Management Suite",
      href: "",
      dates: "Oct 2024 - Jan 2025",
      active: false,
      // First freelance project - anonymized description, no public source
      role: "Lead Developer - WPF desktop client, RFID Reader SDK, back-office integration",
      description:
        "Windows app for counting, tagging and moving jewellery with UHF RFID, built around the reader vendor's own tool. Adds branch sign-in, licensing, anti-theft alerts, audits, and inter-branch transfers checked tag by tag against the back office.",
      technologies: ["C#", "WPF", ".NET Framework 4.7.2", "Material Design in XAML", "RFID Reader SDK", "REST APIs"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/jewellery-rfid-suite",
          icon: <LayersIcon className="size-3" />,
        },
      ],
      image: "/projects/jewellery-rfid.webp",
      video: "",
    },
    {
      title: "Stock Control & Handheld RFID Inventory API",
      href: "",
      dates: "Jan 2024 - May 2024",
      active: false,
      description:
        "Real-time RFID stock audit system supporting Android handheld scanners. Built high-performance REST APIs and complex MySQL/MSSQL stored procedures with duplicate tag filtering, discrepancy reconciliation, and instant reporting under high scan volumes.",
      technologies: ["C#", "ASP.NET", "RFID", "MSSQL", "MySQL", "REST API"],
      links: [],
      image: "/projects/stock-control.webp",
      video: "",
    },
    {
      title: "AES Encryption and Decryption Using CryptoJS",
      href: "https://github.com/aravind-govindhasamy/simple-aes-encrypt-decrypt-cryptojs",
      dates: "Mar 2024 - Apr 2024",
      active: false,
      description:
        "Demonstrates AES encryption and decryption using CryptoJS in HTML/JavaScript with a user-friendly interface and cryptographic best practices for secure data transmission.",
      technologies: ["JavaScript", "HTML", "CryptoJS"],
      links: [
        {
          type: "Source",
          href: "https://github.com/aravind-govindhasamy/simple-aes-encrypt-decrypt-cryptojs",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Live Demo",
          href: "https://aravind-govindhasamy.github.io/simple-aes-encrypt-decrypt-cryptojs/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/aes-cryptography.webp",
      video: "",
    },
    {
      title: "Library Fine Collection Kiosk",
      href: "",
      dates: "Aug 2023 - Dec 2023",
      active: false,
      description:
        "A working prototype of a self-service kiosk for overdue library fines. A patron scans an ID card, pays through a Razorpay QR code made for exactly that fine, and the kiosk confirms the payment itself. Built at 2CQR and written up as my MCA mini project; it never ran at a library.",
      technologies: ["C#", "WinForms", "Razorpay QR Codes API", "MySQL", "MSSQL", "Koha"],
      links: [
        {
          type: "Case Study",
          href: "/case-studies/library-fine-kiosk",
          icon: <LayersIcon className="size-3" />,
        },
      ],
      image: "/projects/library-kiosk.webp",
      video: "",
    },
    {
      title: "IoT-Based Smart Library System using RFID",
      href: "",
      dates: "Jan 2023 - May 2023",
      active: false,
      description:
        "Smart library system using RFID and IoT to automate book check-in and check-out with real-time monitoring of book inventory and patron transactions, backed by SQL Server.",
      technologies: ["C#", "ASP.NET", "SQL Server", "RFID", "IoT"],
      links: [],
      image: "/projects/smart-library.webp",
      video: "",
    },
    {
      title: "Bitcoin Mining Setup using Raspberry Pi and Kali Linux",
      href: "",
      dates: "Jan 2022 - Apr 2022",
      active: false,
      description:
        "UG project: developed a low-cost Bitcoin mining system using Raspberry Pi and open-source software, exploring the feasibility of mining cryptocurrencies with energy-efficient hardware and tuning configurations to maximize efficiency.",
      technologies: ["Raspberry Pi", "Kali Linux", "Python"],
      links: [],
      image: "/projects/bitcoin-mining.webp",
      video: "",
    },
  ],
  // Smaller research, notes and tools, listed under the case studies. href "" = private repo.
  studies: [
    {
      title: "Dynamic SQL reports and exports",
      dates: "Nov 2024 – May 2025",
      description:
        "A study in metadata-driven reporting: a filter model that describes each report filter (control type, validation, dependent filters, server-side or client-side), stored-procedure notes, and export from SQL to PDF, Excel and Word.",
      href: "",
    },
    {
      title: "Multi-server database backups for Windows",
      dates: "Jul 2025 – Aug 2025",
      description:
        "Batch utilities that back up many MySQL or SQL Server databases across servers: settings in a .env file, timestamped dumps, optional 7-Zip compression, clean-up of old backups, activity and error logs, scheduled with Task Scheduler.",
      href: "https://github.com/BUDEGlobalEnterprise/MySQL-Auto-Backup-Script",
    },
    {
      title: "ERPNext and RFID for plant nurseries",
      dates: "Sep 2025 – Oct 2025",
      description:
        "An 8,000-word guide to running a plant nursery on ERPNext with RFID: the operational problems, the modules that fit, implementation steps and return on investment. Written alongside the Chainway C72 proposal that led to Bude Suite.",
      href: "",
    },
    {
      title: "ESP32-S3-BOX-3 project ideas",
      dates: "Nov 2025",
      description:
        "Researched smart-home and wearable projects for Espressif's ESP32-S3-BOX-3, each with its core features, integrations and the analytics it would produce.",
      href: "https://github.com/BUDEGlobalEnterprise/BUDE-ESP32-S3-BOX-3-Projects",
    },
    {
      title: "3D vault: CAD and printing experiments",
      dates: "Sep 2026 – Present",
      description:
        "A personal CAD lab: Fusion 360 and OpenSCAD parametric designs, printable collections and Three.js print-bed experiments, versioned with Git LFS.",
      href: "",
    },
  ],
  // Home page highlights. The /credentials page lists the courses below in full.
  certifications: [
    {
      title: "2nd Place, Inter-College Coding Hackathon",
      issuer: "Sri Ramakrishna Mission Vidyalaya College of Arts and Science",
      date: "2023",
      image: "/logos/srmvcas.webp",
    },
    {
      title: "NCC - B & C Certificates",
      issuer: "NCC India",
      date: "2019 - 2022",
      image: "/certificates/ncc.webp",
    },
    {
      title: "Getting started with Azure IoT Hub",
      issuer: "Coursera",
      date: "Jun 2025",
      image: "",
    },
    {
      title: "Programming Using Python",
      issuer: "HCL GUVI",
      date: "Feb 2022",
      image: "/certificates/python.webp",
    },
  ],
  credentials: [
    {
      title: "Getting started with Azure IoT Hub",
      issuer: "Coursera",
      date: "Jun 2025",
      credentialId: "57YSIWNPM83P",
      href: "https://coursera.org/verify/57YSIWNPM83P",
      skills: ["Azure IoT Hub", "Cloud Telemetry", "Stream Analytics", "Data Visualization"],
      highlights: [
        "Create an IoT hub & IoT device in Azure and use a Raspberry Pi web simulator to send telemetry data to the IoT hub",
        "Create an Azure Cloud storage account to store the telemetry data and also a Stream Analytics job to fetch the data in a CSV file",
        "Analyze and Visualize the data using Line charts and Area charts in Microsoft Excel online"
      ]
    },
    {
      title: "Business Analysis: Process Modeling & Requirements Gathering",
      issuer: "Coursera",
      date: "Oct 2025",
      credentialId: "CGIKMZS8MHJ6",
      href: "https://coursera.org/verify/CGIKMZS8MHJ6",
      skills: ["Business Analysis", "Process Modeling", "Requirements Gathering"],
      highlights: [
        "Analyze business processes and capture functional and non-functional requirements",
        "Define process flows, workflows, and organizational context maps",
        "Break down business challenges into structured technical requirements"
      ]
    },
    {
      title: "Business Analysis & Process Management",
      issuer: "Coursera",
      date: "Aug 2025",
      credentialId: "LXGZVW3AII3C",
      href: "https://coursera.org/verify/LXGZVW3AII3C",
      skills: ["Business Analysis", "Process Management", "Problem Solving"],
      highlights: [
        "Analyze business processes and find solutions to existing business problems",
        "Define your business processes, their objectives and how they flow within the organizational context",
        "Evaluate the current business from a process view, break down the problems, and find an applicable business solution"
      ]
    },
    {
      title: "Automate tasks and processes with Jira",
      issuer: "Coursera",
      date: "Jun 2025",
      credentialId: "53UUAQA153X0",
      href: "https://coursera.org/verify/53UUAQA153X0",
      skills: ["Jira", "Process Automation", "Agile Project Management"],
      highlights: [
        "Create automation rules with Jira using triggers, conditions and events",
        "Automate business processes and completion tracking by adding sub-tasks and updating field values",
        "Use branches and smart values to manage dependencies and email communication"
      ]
    },
    {
      title: "Introduction to Programming Using Python",
      issuer: "HCL GUVI",
      date: "Feb 2022",
      credentialId: "tX169wI1182540ZO18",
      href: "https://www.guvi.in/certificate?id=tX169wI1182540ZO18",
      skills: ["Problem Solving", "Python (Programming Language)"],
      highlights: [
        "Mastered core Python programming constructs, data structures, control flow, and clean code principles."
      ]
    },
    {
      title: "Game development using PyGame",
      issuer: "HCL GUVI",
      date: "Sep 2020",
      credentialId: "3147S04P11NIn404h6",
      href: "https://www.guvi.in/certificate?id=3147S04P11NIn404h6",
      skills: ["Problem Solving", "Python (Programming Language)", "PyGame", "Game Architecture"],
      highlights: [
        "Developed structured interactive game loops, handled collision detection, frame rate rendering, and asset state management."
      ]
    },
  ],
} as const;
