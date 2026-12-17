import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

const EMAIL = "kevinu2234@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/kevin-upadhyay-45a959294";
const GITHUB_URL = "https://github.com/kevinupadhyay";
const PORTFOLIO_REPO_URL = "https://github.com/kevinupadhyay/Portfolio-";
const CLAWCOURT_GITHUB_URL = "https://github.com/TanishqMathur4/ClawMarket";
const ECOOFFSET_GITHUB_URL = "https://github.com/Harshal6927/ecoOffset";
const SOCCER_URL = "https://github.com/sbalagan22/Soccer-Forecast";
const GRIDLOCK_URL = "https://github.com/a1desai/MongoDB-Hackathon";
const RESUME_URL = `${import.meta.env.BASE_URL}Kevin-Upadhyay-Resume.pdf`;

const navItems = [
  { id: "spawn", label: "Spawn", icon: "sky" },
  { id: "wood", label: "Wood", icon: "wood" },
  { id: "stone", label: "Stone", icon: "stone" },
  { id: "iron", label: "Iron", icon: "iron" },
  { id: "diamond", label: "Diamond", icon: "diamond" },
  { id: "netherite", label: "Netherite", icon: "netherite" },
  { id: "village", label: "Village", icon: "village" },
  { id: "nether-portal", label: "Portal", icon: "netherite" }
];

const education = [
  {
    school: "University of Waterloo",
    degree: "Honours Mathematics, Co-op",
    date: "Expected Apr 2030",
    location: "Waterloo, ON",
    tags: ["Mathematics", "Software", "Machine Learning"],
    details: "President’s Scholarship ($2,000) and Mary N. Bales Entrance Scholarship ($2,500)."
  },
  {
    school: "West Humber Collegiate Institute",
    degree: "Ontario Secondary School Diploma",
    date: "June 2025",
    location: "Toronto, ON",
    tags: ["MST Diploma", "SHSM Red Seal", "Honour Roll Gr 7-12", "Ontario Scholar"],
    details: "Academic Honour Roll and specialized technology pathway."
  }
];

const experiences = [
  {
    title: "AI Marketing Operations Specialist (Co-op)",
    org: "GoFleet / ZenduIT",
    dates: "Aug 2026 – Present",
    badge: "ACTIVE",
    bullets: [
      "I automated daily reporting for three Google Ads campaigns. Python calculates performance metrics and Claude drafts recommendations for the marketing team to review.",
      "I built a workflow that turns customer calls into HTML newsletter drafts. Customer Success can now edit and send campaigns in Zoho on their own.",
      "I published six regional landing pages in WordPress for a reseller campaign."
    ]
  },
  {
    title: "VP of Communications",
    org: "University of Waterloo Place Residence Council",
    dates: "May – Aug 2026",
    bullets: [
      "I led communications for Bonfire, WATERpaLOOza and Pocket Pals, from the first posters to the post-event surveys."
    ]
  },
  {
    title: "Campus Manager & Ambassador",
    org: "Frosh Fest 2025, Waterloo",
    dates: "Aug 2025 – Apr 2026",
    bullets: [
      "I worked with residences and student groups to introduce incoming Waterloo students to Frosh Fest."
    ]
  },
  {
    title: "Summer Experience Volunteer",
    org: "SARIT, York University",
    dates: "Jul – Aug 2024",
    bullets: [
      "I returned to the lab to work on Python prototypes and trace how the vehicle powered its onboard electronics.",
      "I also helped run hands-on engineering activities for kids at York’s summer camp."
    ]
  },
  {
    title: "Research Co-op Student",
    org: "SARIT, Lassonde School of Engineering, York University",
    dates: "Feb – Jun 2024",
    bullets: [
      "I worked with York researchers to test at least five vehicle systems, debugging Python code and checking the wiring between components.",
      "I helped install a reversing alarm on SARIT 5 and tested a Raspberry Pi camera system that warns the driver as an obstacle gets closer.",
      "When a GPS receiver wouldn’t start, I tested its connection to the Raspberry Pi and documented what the team still needed to check."
    ]
  }
];

const leadership = [
  {
    icon: "iron-sword",
    title: "President - Chess Club, WHCI",
    dates: "Sep 2024-Jun 2025",
    text: "Co-founded and led the club. Organized tournaments, training sessions, and fundraising initiatives."
  },
  {
    icon: "book-quill",
    title: "Vice President - Scholarly Service Society Toronto",
    dates: "Sep 2023-Jun 2025",
    text: "Organized volunteer opportunities with community partners and shared them with 30+ students through Google Classroom."
  },
  {
    icon: "written-page",
    title: "Secretary - Model UN Club, WHCI",
    dates: "Sep 2023-Jun 2024",
    text: "Organized meetings and managed club communications. Designed digital posters and supported social media campaigns."
  },
  {
    icon: "leather-shield",
    title: "Lead Manager & Coach Assistant - Cricket Team, WHCI",
    dates: "Sep 2023-Jun 2024",
    text: "Assisted with team organization, logistics, and practice coordination. Supported coaching staff during games and training activities."
  }
];

const projects = [
  {
    icon: "football",
    title: "Soccer Forecast",
    org: "Team project",
    date: "Dec 2026",
    summary: "I built the next-move model for a soccer replay. It predicted both the action and team correctly on 65.1% of plays in one unseen match.",
    bullets: [
      "I synced Next Move with the player tracking and the shot and win forecasts across both halves.",
      "I trained on two annotated matches and tuned on a third. The model ranks 24 outcomes using the current action and pitch location.",
      "On 2,104 event pairs in a fourth match, accuracy rose from a 34.6% baseline to 65.1%. The top three picks included the correct outcome 85.6% of the time.",
      "Excluding passes and drives, first-pick accuracy fell to 9.2%."
    ],
    tags: ["Python", "pandas", "React", "TypeScript"],
    links: [
      { label: "GitHub", href: SOCCER_URL },
      { label: "Test results", href: `${SOCCER_URL}/blob/main/models/next/RESULTS.md` }
    ]
  },
  {
    icon: "lightning",
    title: "GridLock",
    org: "MongoDB Agents in Context",
    date: "Nov 2026",
    summary: "What happens if a generator trips during a heat wave? I built the 3D map for our Ontario power grid simulation.",
    bullets: [
      "Our team simulated how AI agents could reduce demand by shifting EV charging or adjusting cooling during a power shortage.",
      "I built the React and Mapbox interface to compare demand across eight simulated regions and zoom into 3D city views.",
      "I combined local search with Mapbox geocoding so cities and regions are still searchable if the API is unavailable."
    ],
    tags: ["React", "Mapbox GL JS", "GeoJSON"],
    links: [{ label: "GitHub", href: GRIDLOCK_URL }]
  },
  {
    icon: "diamond-item",
    title: "ClawCourt (Agent 58)",
    org: "OpenClaw Toronto",
    date: "May 2026",
    awards: "UX Master Award, x402 Master Award",
    summary: "I built the live ledger for an escrow system where an AI referee checks the work before funds change hands.",
    bullets: [
      "Our team used the x402 payment protocol and GOAT Network to hold funds while the referee evaluated a delivery.",
      "I linked the referee’s decision to the blockchain transaction so the audience could follow a payment from deposit to payout or refund on one screen."
    ],
    tags: ["Next.js", "TypeScript", "x402"],
    links: [{ label: "GitHub", href: CLAWCOURT_GITHUB_URL }]
  },
  {
    icon: "emerald-item",
    title: "EcoOffset",
    org: "GenAI Genesis",
    date: "Mar 2026",
    summary: "A Chrome extension that shows a product’s estimated carbon footprint and lower-impact alternatives right on the shopping page.",
    bullets: [
      "I built the React interface that puts estimated emissions and recyclable materials next to the product a shopper is considering.",
      "Our team went from idea to a working browser demo in one weekend."
    ],
    tags: ["React", "JavaScript", "Chrome APIs"],
    links: [
      { label: "GitHub", href: ECOOFFSET_GITHUB_URL },
      { label: "Devpost", href: "https://devpost.com/software/ecooffset" }
    ]
  },
  {
    icon: "diamond-item",
    title: "This portfolio",
    org: "Personal project",
    date: "2026",
    summary: "I turned my portfolio into a mining adventure. There’s a hidden challenge if you find the key in the stronghold.",
    bullets: [
      "I tied the miner and the blocks in the scrollbar to your position on the page.",
      "I built the inventory, achievements and a Minesweeper challenge in React. The portal remembers when you’ve collected the pearl."
    ],
    tags: ["React", "Vite", "GitHub Pages"],
    links: [{ label: "GitHub", href: PORTFOLIO_REPO_URL }]
  },
  {
    icon: "redstone-item",
    title: "Memory Match Mania",
    org: "Personal project",
    date: "Jun 2024",
    summary: "A card-matching game with adjustable difficulty, sound cues and instant feedback.",
    bullets: [
      "I wrote the matching logic in vanilla JavaScript and added sound and visual cues for each attempt.",
      "I added difficulty settings so players could choose how challenging they wanted each round to be."
    ],
    tags: ["JavaScript", "Game development"]
  },
  {
    icon: "copper-item",
    title: "Family Feud Game",
    org: "Personal project",
    date: "Jan 2023",
    summary: "A survey guessing game that runs in the terminal, with multiple difficulty levels.",
    bullets: [
      "I used Python to handle player guesses and move the game between rounds.",
      "I added difficulty settings and prompts to guide players through each turn."
    ],
    tags: ["Python", "Command line"]
  },
  {
    icon: "lapis-item",
    title: "Tic Tac Toe",
    org: "Personal project",
    date: "Dec 2022",
    summary: "One of my first Python games and a way to practise object-oriented programming.",
    bullets: [
      "I used Python classes to organise the board, handle turns and check for a win."
    ],
    tags: ["Python", "OOP"]
  }
];

const playerStats = [
  ["Projects", projects.length],
  ["Hackathon awards", 2],
  ["Co-op roles", 2],
  ["Leadership roles", "5+"],
  ["Entrance scholarships", "$4,500"]
];

const skillGroups = [
  ["Languages", ["Python", "JavaScript", "TypeScript", "Java", "Racket", "HTML", "CSS"]],
  ["Web & maps", ["React", "Next.js", "Vite", "Mapbox GL JS", "Chrome Extensions"]],
  ["Data & automation", ["pandas", "pytest", "Claude", "Google Ads", "Zoho CRM", "WordPress"]],
  ["Engineering", ["Git", "GitHub Actions", "Raspberry Pi", "Fusion 360", "Soldering", "Wiring"]]
];

const certifications = [
  ["Google Cloud: Generative AI", "Jul 2024"],
  ["Fusion 360 Certification", "Jul 2024"],
  ["Android Development (Udemy)", "Dec 2024"],
  ["Standard First Aid & CPR C", "Nov 2023"],
  ["Innovation & Entrepreneurship", "Oct 2023"],
  ["EDI Training, York University", "May 2024"],
  ["Leadership SHSM Certification", "May 2024"],
  ["Customer Service SHSM Certification", "May 2024"],
  ["WHMIS I & II", "Feb 2024"],
  ["Infection Control Certification", "Feb 2024"],
  ["BEST Startup Experience", "Mar 2024"],
  ["Let's Talk Science STEM Workshop", "Mar 2024"]
];

const awards = [
  ["UX Master Award", "OpenClaw Toronto Hackathon / May 2026", "Won for ClawCourt, an AI referee + escrow dashboard."],
  ["x402 Master Award", "OpenClaw Toronto Hackathon / May 2026", "Our team used x402 for payments between AI agents."],
  ["Ontario Scholar", "West Humber C.I. / June 2025", "Top academic achievement upon graduation."],
  ["Entrance Scholarships", "University of Waterloo / 2025", "President’s Scholarship and Mary N. Bales Entrance Scholarship."]
];

const trades = [
  ["LinkedIn", "blue", LINKEDIN_URL],
  ["GitHub", "purple", GITHUB_URL],
  ["Email", "green", `mailto:${EMAIL}`],
  ["Phone", "orange", "tel:+14374224234"]
];

const quickInventory = [
  ["Current Spawn", "Waterloo, ON"],
  ["Class", "Waterloo Math Co-op"],
  ["Current role", "AI Marketing Operations at GoFleet / ZenduIT"],
  ["Latest build", "Soccer Forecast"]
];

const rewardTypes = ["coal", "iron", "diamond", "emerald", "redstone", "lapis"];

function useScrollState() {
  const [state, setState] = useState({ progress: 0, direction: "idle", active: "spawn" });

  useEffect(() => {
    let lastY = window.scrollY;
    let idleTimer;

    const update = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(window.scrollY / max, 1);
      const direction = window.scrollY > lastY ? "down" : window.scrollY < lastY ? "up" : "idle";
      lastY = window.scrollY;

      const activeSection =
        navItems
          .map((item) => document.getElementById(item.id))
          .filter(Boolean)
          .reverse()
          .find((section) => section.getBoundingClientRect().top <= 160)?.id || "spawn";

      setState({ progress, direction, active: activeSection });
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        setState((current) => ({ ...current, direction: "idle" }));
      }, 180);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return state;
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function CustomCursor() {
  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine)");

    const updateCursorMode = () => {
      document.body.classList.toggle("custom-cursor-enabled", pointerQuery.matches);
    };

    updateCursorMode();
    pointerQuery.addEventListener("change", updateCursorMode);

    return () => {
      document.body.classList.remove("custom-cursor-enabled");
      pointerQuery.removeEventListener("change", updateCursorMode);
    };
  }, []);

  return null;
}

function getMinerState(direction, currentBlock, crackStage) {
  if (direction === "down") {
    return crackStage <= 1 ? "look-down" : "mine-down";
  }

  if (direction === "up") {
    return currentBlock % 5 <= 1 ? "build-up-high" : "build-up-low";
  }

  return "idle-front";
}

function PixelMiner({ state = "idle-front" }) {
  return (
    <div className={`miner miner-${state}`} aria-hidden="true" data-state={state}>
      <span className="miner-pickaxe">
        <i></i>
      </span>
      <span className="miner-head">
        <i className="miner-hair"></i>
        <i className="miner-eye miner-eye-left"></i>
        <i className="miner-eye miner-eye-right"></i>
      </span>
      <span className="miner-body"></span>
      <span className="miner-arm miner-arm-left"></span>
      <span className="miner-arm miner-arm-right"></span>
      <span className="miner-leg miner-leg-left"></span>
      <span className="miner-leg miner-leg-right"></span>
    </div>
  );
}

function MiningScrollbar({ progress, direction }) {
  const railRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const totalBlocks = 44;
  const blockProgress = progress * totalBlocks;
  const currentBlock = Math.min(Math.floor(blockProgress + 0.75), totalBlocks - 1);
  const crackStage = Math.min(Math.floor((blockProgress % 1) * 4) + 1, 4);
  const minerState = getMinerState(direction, currentBlock, crackStage);
  const footPosition = `clamp(88px, calc(${progress * 100}% + 8px), calc(100% - 4px))`;

  const blocks = useMemo(
    () =>
      Array.from({ length: totalBlocks }, (_, index) => {
        const sectionIndex = Math.floor((index / totalBlocks) * navItems.length);
        return navItems[Math.min(sectionIndex, navItems.length - 1)].icon;
      }),
    []
  );

  useEffect(() => {
    if (!dragging) return undefined;

    const drag = (event) => {
      const rect = railRef.current.getBoundingClientRect();
      const y = Math.min(Math.max(event.clientY - rect.top, 0), rect.height);
      const nextProgress = y / rect.height;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: max * nextProgress, behavior: "auto" });
    };

    const stop = () => setDragging(false);
    window.addEventListener("pointermove", drag);
    window.addEventListener("pointerup", stop);

    return () => {
      window.removeEventListener("pointermove", drag);
      window.removeEventListener("pointerup", stop);
    };
  }, [dragging]);

  return (
    <aside className="mining-scrollbar" aria-label="Mining progress">
      <div className="mine-rail" ref={railRef} onPointerDown={() => setDragging(true)}>
        {blocks.map((type, index) => {
          const broken = index < currentBlock;
          const cracking = index === currentBlock && direction === "down";
          const placing = index === currentBlock && direction === "up";
          return (
            <span
              className={`mine-block block-${type} ${broken ? "is-broken" : ""} ${cracking ? `is-cracking crack-${crackStage}` : ""} ${placing ? "is-placing" : ""}`}
              key={`${type}-${index}`}
            ></span>
          );
        })}
        <button
          className="miner-thumb"
          type="button"
          aria-label="Drag mining progress"
          style={{ top: footPosition }}
          onPointerDown={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
        >
          <PixelMiner state={minerState} />
        </button>
      </div>
    </aside>
  );
}

function Navbar({ active }) {
  return (
    <header className="nav">
      <button className="logo" type="button" onClick={() => scrollToId("spawn")}>
        K.U
      </button>
      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <button
            className={active === item.id ? "active" : ""}
            type="button"
            key={item.id}
            onClick={() => scrollToId(item.id)}
          >
            <span className={`nav-ore block-${item.icon}`}></span>
            {item.label}
          </button>
        ))}
      </nav>
      <nav className="mobile-links" aria-label="Shortcuts">
        <button type="button" onClick={() => scrollToId("diamond")}>Projects</button>
        <button type="button" onClick={() => scrollToId("village")}>Contact</button>
      </nav>
    </header>
  );
}

function SectionTitle({ label, subtitle }) {
  return (
    <div className="section-title reveal">
      <p>{label}</p>
      {subtitle && <span>{subtitle}</span>}
    </div>
  );
}

function AchievementToasts({ toasts }) {
  return (
    <div className="achievement-stack" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div className="achievement-toast" key={toast.id}>
          <span className="achievement-icon" aria-hidden="true"></span>
          <div>
            <small>Achievement Unlocked:</small>
            <strong>{toast.title}</strong>
            {toast.detail && <p>{toast.detail}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero layer-sky" id="spawn">
      <div className="sky-art" aria-hidden="true">
        <span className="sun"></span>
        <span className="cloud cloud-a"></span>
        <span className="cloud cloud-b"></span>
        <span className="cloud cloud-c"></span>
        <span className="bird bird-a"></span>
        <span className="bird bird-b"></span>
      </div>
      <div className="hero-content reveal">
        <p className="spawn-label">Welcome to my world</p>
        <h1>
          <span>KEVIN</span>
          <strong>UPADHYAY</strong>
        </h1>
        <div className="subtitle-box">Waterloo Math Co-op · Software & Machine Learning</div>
        <div className="hero-actions">
          <button className="pixel-button green" type="button" onClick={() => scrollToId("wood")}>
            START MINING
          </button>
          <button className="pixel-button blue" type="button" onClick={() => scrollToId("diamond")}>
            PROJECTS
          </button>
          <a className="pixel-button purple" href={RESUME_URL} download>
            RESUME ↓
          </a>
          <button className="pixel-button brown" type="button" onClick={() => scrollToId("resume-chest")}>
            OPEN CHEST
          </button>
        </div>
      </div>
      <div className="grass-ground" aria-hidden="true"></div>
    </section>
  );
}

function WoodAge() {
  return (
    <section className="layer layer-wood" id="wood">
      <SectionTitle label="[ WHO AM I? ]" />
      <div className="two-col">
        <article className="pixel-card reveal">
          <h2>SPAWN INFO</h2>
          <p>
            I study math at Waterloo. Lately I’ve been trying to predict the next play in a soccer match
            and mapping what happens to Ontario’s power grid during a heat wave. You can try my
            Minesweeper challenge here if you find the portal key.
          </p>
          <div className="quick-inventory" aria-label="Quick Inventory">
            <h3>Quick Inventory</h3>
            {quickInventory.map(([label, value]) => (
              <div className="quick-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="pixel-card reveal delay-1">
          <h2>PLAYER STATS</h2>
          <div className="stat-list">
            {playerStats.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </article>
      </div>

      <SectionTitle label="EDUCATION" />
      <div className="education-grid">
        {education.map((item) => (
          <article className="pixel-card reveal" key={item.school}>
            <div className="meta-line">
              <span>{item.date}</span>
              <span>{item.location}</span>
            </div>
            <h2>{item.school}</h2>
            <p className="role">{item.degree}</p>
            <p>{item.details}</p>
            <TagRow tags={item.tags} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section className="layer layer-stone" id="stone">
      <SectionTitle label="[ EXPERIENCE LOG ]" />
      <div className="accordion">
        {experiences.map((item, index) => (
          <article className={`accordion-card reveal ${open === index ? "open" : ""}`} key={item.title}>
            <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
              <span>
                <strong>{item.title}</strong>
                <small>{item.org}</small>
              </span>
              <span className="accordion-meta">
                {item.badge && <i>{item.badge}</i>}
                {item.dates}
                <b className="expand-arrow">{open === index ? "▲" : "▼"}</b>
              </span>
            </button>
            <div className="accordion-body" aria-hidden={open !== index}>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="layer layer-iron" id="iron">
      <SectionTitle label="GUILD LEADERSHIP" />
      <div className="leadership-grid">
        {leadership.map((item) => (
          <article className="pixel-card icon-card reveal" key={item.title}>
            <div className={`pixel-icon icon-${item.icon}`} aria-hidden="true"></div>
            <span className="date">{item.dates}</span>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects({ onProjectInspect }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const inspectProject = (project) => {
    setSelectedProject(project);
    onProjectInspect();
  };

  return (
    <section className="layer layer-diamond" id="diamond">
      <SectionTitle label="[ DIAMOND PROJECTS ]" subtitle="Mine a project block to inspect." />
      <div className="project-grid">
        {projects.map((item) => (
          <article className="project-card reveal" key={item.title}>
            <div className={`project-icon icon-${item.icon}`} aria-hidden="true"></div>
            <div className="project-card-body">
              <div className="meta-line">
                <span>{item.date}</span>
                <span>{item.org}</span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
              {item.awards && <p className="award-line">{item.awards}</p>}
            </div>
            <div className="project-card-actions">
              <TagRow tags={item.tags} />
              <div className="project-links">
                <button
                  className="inspect-label"
                  type="button"
                  aria-label={`Inspect ${item.title}`}
                  aria-haspopup="dialog"
                  onClick={() => inspectProject(item)}
                >
                  Inspect
                </button>
                {item.links?.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${item.title} ${label}`}>
                    {label} ↗
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      {selectedProject && (
        <ProjectInspectionModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}

const MINE_ROWS = 6;
const MINE_COLS = 6;
const TNT_COUNT = 6;

function createEmptyMinesweeperBoard() {
  return Array.from({ length: MINE_ROWS * MINE_COLS }, (_, index) => ({
    id: index,
    nearby: 0,
    reward: rewardTypes[index % rewardTypes.length],
    revealed: false,
    flagged: false,
    tnt: false
  }));
}

function getMineNeighbors(tileId) {
  // Returns the standard Minesweeper neighborhood: up/down/left/right plus all
  // four diagonals. Corner and edge tiles naturally return fewer valid neighbors.
  const row = Math.floor(tileId / MINE_COLS);
  const col = tileId % MINE_COLS;
  const neighbors = [];

  for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
    for (let colOffset = -1; colOffset <= 1; colOffset += 1) {
      if (rowOffset === 0 && colOffset === 0) continue;

      const nextRow = row + rowOffset;
      const nextCol = col + colOffset;
      if (nextRow < 0 || nextRow >= MINE_ROWS || nextCol < 0 || nextCol >= MINE_COLS) continue;

      neighbors.push(nextRow * MINE_COLS + nextCol);
    }
  }

  return neighbors;
}

function createMinesweeperBoard(firstClickId) {
  const tntPositions = new Set();
  const protectedTiles = new Set([firstClickId, ...getMineNeighbors(firstClickId)]);
  const availableTiles = Array.from({ length: MINE_ROWS * MINE_COLS }, (_, index) => index).filter(
    (index) => !protectedTiles.has(index)
  );

  // First-click-safe generation: TNT is placed after the first click and kept out of
  // the clicked tile plus its 8 surrounding neighbors, giving the player a useful opening.
  while (tntPositions.size < TNT_COUNT && availableTiles.length > 0) {
    const pickIndex = Math.floor(Math.random() * availableTiles.length);
    const [pickedTile] = availableTiles.splice(pickIndex, 1);
    tntPositions.add(pickedTile);
  }

  return Array.from({ length: MINE_ROWS * MINE_COLS }, (_, index) => {
    // Neighbor counting uses standard Minesweeper rules: all 8 surrounding squares
    // are counted, including diagonals. Edges/corners simply have fewer neighbors.
    const nearby = getMineNeighbors(index).filter((neighborId) => tntPositions.has(neighborId)).length;

    return {
      id: index,
      nearby,
      reward: rewardTypes[index % rewardTypes.length],
      revealed: false,
      flagged: false,
      tnt: tntPositions.has(index)
    };
  });
}

function revealSafeArea(tiles, startId) {
  const nextTiles = tiles.map((tile) => ({ ...tile }));
  const queue = [startId];
  const visited = new Set();

  while (queue.length > 0) {
    const tileId = queue.shift();
    if (visited.has(tileId)) continue;
    visited.add(tileId);

    const tile = nextTiles[tileId];
    if (!tile || tile.flagged || tile.tnt) continue;

    tile.revealed = true;
    if (tile.nearby !== 0) continue;

    getMineNeighbors(tileId).forEach((neighborId) => {
      const neighbor = nextTiles[neighborId];
      if (neighbor && !neighbor.revealed && !neighbor.flagged && !neighbor.tnt) {
        queue.push(neighborId);
      }
    });
  }

  return nextTiles;
}

function TntMinesweeper({ onAchievement }) {
  const [tiles, setTiles] = useState(() => createEmptyMinesweeperBoard());
  const [status, setStatus] = useState("playing");
  const [showHelp, setShowHelp] = useState(false);
  const [firstClick, setFirstClick] = useState(true);
  const [blockClicks, setBlockClicks] = useState(0);
  const [resets, setResets] = useState(0);
  const [recruiterVisible, setRecruiterVisible] = useState(false);
  const recruiterShownRef = useRef(false);
  const gameRootRef = useRef(null);
  const startTimeRef = useRef(Date.now());
  const longPressTimerRef = useRef(null);
  const longPressFlaggedRef = useRef(false);

  const safeTiles = tiles.filter((tile) => !tile.tnt).length;
  const revealedSafeTiles = tiles.filter((tile) => tile.revealed && !tile.tnt).length;
  const flaggedTiles = tiles.filter((tile) => tile.flagged).length;

  const unlockRecruiterRetention = useCallback(() => {
    if (recruiterShownRef.current) return;
    recruiterShownRef.current = true;
    setRecruiterVisible(true);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (status === "playing" && Date.now() - startTimeRef.current >= 60000) {
        unlockRecruiterRetention();
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [status, unlockRecruiterRetention]);

  useEffect(() => {
    const root = gameRootRef.current;
    if (!root) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setRecruiterVisible(false);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const resetGame = () => {
    setTiles(createEmptyMinesweeperBoard());
    setStatus("playing");
    setFirstClick(true);
    startTimeRef.current = Date.now();
    setResets((current) => {
      const next = current + 1;
      if (next >= 3) unlockRecruiterRetention();
      return next;
    });
  };

  const hasWon = (nextTiles) => nextTiles.every((tile) => tile.tnt || tile.revealed);

  const toggleFlag = (tileId) => {
    if (status !== "playing") return;

    // Flagging logic: right-click on desktop or long-press/tap flow on mobile marks a
    // covered tile as suspected TNT. Flagged tiles cannot be mined until unflagged.
    setTiles((currentTiles) =>
      currentTiles.map((tile) =>
        tile.id === tileId && !tile.revealed ? { ...tile, flagged: !tile.flagged } : tile
      )
    );
  };

  const revealTile = (tileId) => {
    if (status !== "playing") return;

    setTiles((currentTiles) => {
      const selected = currentTiles.find((tile) => tile.id === tileId);
      if (!selected || selected.revealed || selected.flagged) return currentTiles;

      setBlockClicks((current) => {
        const next = current + 1;
        if (next >= 20) unlockRecruiterRetention();
        return next;
      });

      const seededTiles = firstClick ? createMinesweeperBoard(tileId) : currentTiles;
      const freshSelected = seededTiles[tileId];
      setFirstClick(false);

      if (freshSelected.tnt) {
        setStatus("lost");
        return seededTiles.map((tile) => (tile.tnt ? { ...tile, revealed: true } : tile));
      }

      const nextTiles = revealSafeArea(seededTiles, tileId);
      if (hasWon(nextTiles)) {
        setStatus("won");
        onAchievement("The End", "You cleared the dungeon.", 7000);
      }

      return nextTiles;
    });
  };

  return (
    <div className="tnt-game reveal visible" ref={gameRootRef}>
      <div className="tnt-game-header">
        <div>
          <p>TNT Minesweeper</p>
          <span>
            {status === "lost"
              ? "TNT triggered. Reset the dungeon."
              : status === "won"
                ? "Dungeon cleared. Safe blocks mined."
                : `Safe blocks mined: ${revealedSafeTiles}/${safeTiles} / Flags: ${flaggedTiles}/${TNT_COUNT}`}
          </span>
        </div>
        <div className="tnt-game-actions">
          <button type="button" onClick={() => setShowHelp((current) => !current)}>
            How to Play
          </button>
          <button type="button" onClick={resetGame}>
            Reset Game
          </button>
        </div>
      </div>

      <div className={`mine-game-grid game-${status}`}>
        {tiles.map((tile) => (
          <button
            className={`mine-tile ${tile.revealed ? "revealed" : ""} ${tile.flagged ? "flagged" : ""} ${tile.tnt && tile.revealed ? "tnt" : ""} reward-${tile.reward}`}
            type="button"
            key={tile.id}
            aria-label={tile.flagged ? "Flagged block" : tile.revealed ? (tile.tnt ? "TNT" : `${tile.nearby} nearby TNT`) : "Hidden block"}
            onClick={() => {
              if (longPressFlaggedRef.current) {
                longPressFlaggedRef.current = false;
                return;
              }
              revealTile(tile.id);
            }}
            onContextMenu={(event) => {
              event.preventDefault();
              toggleFlag(tile.id);
            }}
            onPointerDown={() => {
              longPressFlaggedRef.current = false;
              longPressTimerRef.current = window.setTimeout(() => {
                longPressFlaggedRef.current = true;
                toggleFlag(tile.id);
              }, 520);
            }}
            onPointerUp={() => window.clearTimeout(longPressTimerRef.current)}
            onPointerLeave={() => window.clearTimeout(longPressTimerRef.current)}
          >
            {tile.flagged && !tile.revealed && <span className="flag-icon">!</span>}
            {tile.revealed && (tile.tnt ? <span className="tnt-icon">TNT</span> : <span>{tile.nearby || ""}</span>)}
          </button>
        ))}
      </div>

      {status === "won" && (
        <div className="mc-confetti" aria-hidden="true">
          {Array.from({ length: 30 }, (_, index) => (
            <span key={index}></span>
          ))}
        </div>
      )}

      {recruiterVisible && status === "playing" && (
        <div className="recruiter-message" role="status">
          <button type="button" aria-label="Close recruiter message" onClick={() => setRecruiterVisible(false)}>
            X
          </button>
          <small>Achievement Unlocked:</small>
          <strong>Recruiter Retention</strong>
          <p>Looks like you’ve been mining here for a while... maybe it’s time to recruit Kevin?</p>
        </div>
      )}

      {showHelp && (
        <div className="how-to-play-modal" role="dialog" aria-modal="true" aria-labelledby="how-to-play-title">
          <button className="how-to-play-backdrop" type="button" aria-label="Close how to play" onClick={() => setShowHelp(false)}></button>
          <div className="how-to-play">
            <div className="inventory-header">
              <h2 id="how-to-play-title">[ HOW TO PLAY ]</h2>
              <button className="inventory-close" type="button" onClick={() => setShowHelp(false)} aria-label="Close how to play">
                X
              </button>
            </div>
            <ul>
              <li>Click a covered block to mine it.</li>
              <li>Avoid TNT.</li>
              <li>Numbers show how many TNT blocks are touching that block.</li>
              <li>Touching means all 8 surrounding blocks: above, below, left, right, and diagonals.</li>
              <li>Example: A block showing 1 means exactly one of its surrounding blocks is TNT.</li>
              <li>Right-click a covered block to place or remove a flag.</li>
              <li>On mobile, long-press a block to place or remove a flag.</li>
              <li>Flag blocks you think contain TNT.</li>
              <li>Reveal all safe blocks to win.</li>
            </ul>
            <div className="neighbor-example" aria-label="Example of counted neighboring blocks">
              {Array.from({ length: 9 }, (_, index) => (
                <span className={index === 4 ? "center" : "neighbor"} key={index}>
                  {index === 4 ? "1" : ""}
                </span>
              ))}
            </div>
            <p className="example-caption">The 8 highlighted blocks around the center are counted.</p>
          </div>
        </div>
      )}
    </div>
  );
}

function NetherPortalBonus({ enderPearlCollected, onAchievement }) {
  const gateRef = useRef(null);
  const gameRef = useRef(null);
  const [portalSeen, setPortalSeen] = useState(false);
  const [entering, setEntering] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const portalActivated = portalSeen && enderPearlCollected;

  useEffect(() => {
    const gate = gateRef.current;
    if (!gate) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPortalSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.42 }
    );

    observer.observe(gate);
    return () => observer.disconnect();
  }, [onAchievement]);

  const enterPortal = () => {
    if (entering || !portalActivated) return;

    setEntering(true);
    onAchievement("Entered Nether Portal");

    setTimeout(() => {
      setGameOpen(true);
      setEntering(false);
      setTimeout(() => {
        const gameTop = gameRef.current?.getBoundingClientRect().top;
        if (typeof gameTop === "number") {
          window.scrollTo({ top: window.scrollY + gameTop - 96, behavior: "smooth" });
        }
      }, 80);
    }, 950);
  };

  return (
    <section
      className={`layer layer-portal-gate ${portalActivated ? "portal-is-active" : ""} ${entering ? "portal-is-entering" : ""}`}
      id="nether-portal"
      ref={gateRef}
    >
      <SectionTitle label="[ NETHER PORTAL ]" subtitle="Enter the portal to play TNT Minesweeper." />

      <div className="portal-area reveal">
        <div className="portal-status">
          <span>{portalActivated ? "Portal Activated" : "Place the Ender Pearl in your inventory to activate the portal."}</span>
        </div>
        <button
          className="portal"
          type="button"
          data-cursor="portal"
          aria-label={portalActivated ? "Enter TNT Minesweeper" : "Dormant portal"}
          disabled={!portalActivated || entering}
          onClick={enterPortal}
        >
          <span className="portal-frame portal-top"></span>
          <span className="portal-frame portal-left"></span>
          <span className="portal-frame portal-right"></span>
          <span className="portal-frame portal-bottom"></span>
          <span className="portal-center"></span>
          <span className="portal-particles"></span>
        </button>
        <button className="pixel-button purple enter-portal" type="button" onClick={enterPortal} disabled={!portalActivated || entering}>
          ENTER PORTAL
        </button>
      </div>

      {entering && <div className="portal-transition" aria-hidden="true"></div>}
      {gameOpen && (
        <div ref={gameRef}>
          <TntMinesweeper onAchievement={onAchievement} />
        </div>
      )}
    </section>
  );
}

function ProjectInspectionModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    document.body.classList.add("modal-open");
    return () => {
      dialog.close();
      document.body.classList.remove("modal-open");
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article className="inventory-window">
        <div className="inventory-header">
          <div>
            <p>Project Inspection</p>
            <h2 id="project-modal-title">{project.title}</h2>
          </div>
          <button className="inventory-close" type="button" autoFocus onClick={onClose} aria-label="Close project inspection">
            X
          </button>
        </div>

        <div className="inventory-grid">
          <div className="inventory-slot project-slot">
            <div className={`project-icon icon-${project.icon}`} aria-hidden="true"></div>
          </div>
          <div className="inventory-details">
            <div className="meta-line">
              <span>{project.date}</span>
              <span>{project.org}</span>
            </div>
            {project.awards && (
              <div className="award-badges">
                {project.awards.split(",").map((award) => (
                  <span key={award.trim()}>{award.trim()}</span>
                ))}
              </div>
            )}
            <TagRow tags={project.tags} />
          </div>
        </div>

        <div className="inventory-section">
          <h3>Quest Log</h3>
          <ul>
            {project.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>

        {project.links?.length > 0 && (
          <div className="inventory-actions">
            {project.links.map((link) => (
              <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        )}
      </article>
    </dialog>
  );
}

function TagRow({ tags }) {
  return (
    <div className="tag-row">
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}

function SkillsAndChest({ enderPearlCollected, onCollectEnderPearl }) {
  const [open, setOpen] = useState(false);
  const [pearlSelected, setPearlSelected] = useState(false);
  const [draggingPearl, setDraggingPearl] = useState(false);
  const [pearlPlaced, setPearlPlaced] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dragging-pearl", draggingPearl);
    return () => document.body.classList.remove("dragging-pearl");
  }, [draggingPearl]);

  const openChest = () => {
    setOpen(true);
    setPearlSelected(false);
    setPearlPlaced(false);
  };

  const collectPearl = () => {
    setPearlSelected(false);
    setDraggingPearl(false);
    setPearlPlaced(true);
    onCollectEnderPearl();
  };

  return (
    <section className="layer layer-netherite" id="netherite">
      <SectionTitle label="[ SKILLS & TOOLS ]" />
      <div className="skills-grid">
        {skillGroups.map(([title, skills]) => (
          <article className="pixel-card reveal" key={title}>
            <h2>{title}</h2>
            <TagRow tags={skills} />
          </article>
        ))}
      </div>

      <h3 className="subhead reveal">Achievements Unlocked</h3>
      <div className="cert-grid reveal">
        {certifications.map(([name, date]) => (
          <article key={name}>
            <strong>{name}</strong>
            <span>{date}</span>
          </article>
        ))}
      </div>

      <SectionTitle label="[ ANCIENT DEBRIS ]" subtitle="Rarest finds. Hardest earned." />
      <div className="award-grid">
        {awards.map(([name, place, text]) => (
          <article className="pixel-card award-card reveal" key={name}>
            <div className="trophy" aria-hidden="true"></div>
            <h2>{name}</h2>
            <span>{place}</span>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div className="stronghold-heading">
        <SectionTitle label="[ STRONGHOLD CHEST ]" subtitle="A strange chest waits near the end of the journey..." />
      </div>
      <div className={`resume-chest reveal ${open ? "open" : ""}`} id="resume-chest">
        <button type="button" className="chest" aria-label="Open stronghold chest" onClick={openChest} aria-expanded={open}>
          <span className="chest-lid"></span>
          <span className="chest-base"></span>
          <span className="chest-lock"></span>
        </button>
        <div className="chest-copy">
          <h2>Stronghold Chest</h2>
          <p>{pearlPlaced ? "Ender Pearl Added to Inventory" : open ? "Ender Pearl Found" : "Click the chest to reveal the portal key."}</p>
        </div>
        {open && (
          <div className="chest-inventory" aria-label="Stronghold chest inventory">
            <div className="chest-instructions">
              <strong>{pearlPlaced ? "Ender Pearl Added to Inventory" : "Ender Pearl Found"}</strong>
              <span>{pearlPlaced ? "The Nether Portal is active." : "Drag it into your inventory, then enter the portal for a surprise challenge."}</span>
            </div>
            <div className="inventory-screen">
              <section className="inventory-panel">
                <h3>Chest</h3>
                <div className="inventory-slot-grid chest-slot-grid">
                  {Array.from({ length: 9 }, (_, index) => (
                    <div className="mc-inventory-slot" key={`chest-${index}`}>
                      {index === 0 && !pearlPlaced && (
                        <button
                          className={`ender-pearl-item ${pearlSelected ? "selected" : ""}`}
                          type="button"
                          draggable
                          aria-label="Ender Pearl"
                          onClick={() => setPearlSelected(true)}
                          onDragStart={(event) => {
                            event.dataTransfer.setData("text/plain", "ender-pearl");
                            setDraggingPearl(true);
                            setPearlSelected(true);
                          }}
                          onDragEnd={() => setDraggingPearl(false)}
                        >
                          <span className="ender-pearl" aria-hidden="true"></span>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </section>
              <section className="inventory-panel">
                <h3>Inventory</h3>
                <div className="inventory-slot-grid player-slot-grid">
                  {Array.from({ length: 9 }, (_, index) => (
                    <button
                      className={`mc-inventory-slot inventory-target ${pearlPlaced && index === 0 ? "filled" : ""} ${pearlSelected ? "ready" : ""}`}
                      type="button"
                      key={`inventory-${index}`}
                      aria-label={`Inventory slot ${index + 1}`}
                      onClick={() => {
                        if (pearlSelected && !pearlPlaced) collectPearl();
                      }}
                      onDragOver={(event) => event.preventDefault()}
                      onDrop={(event) => {
                        event.preventDefault();
                        if (event.dataTransfer.getData("text/plain") === "ender-pearl") {
                          collectPearl();
                        }
                      }}
                    >
                      {pearlPlaced && index === 0 && <span className="ender-pearl" aria-hidden="true"></span>}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(EMAIL);
    } else {
      const input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1700);
  };

  return (
    <section className="layer layer-village" id="village">
      <SectionTitle label="[ VILLAGE TRADING HALL ]" subtitle="Click a villager to trade" />
      <div className="villager-grid">
        {trades.map(([label, color, href]) => (
          <a className={`villager-card ${color} reveal`} href={href} key={label} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
            <span className="villager">
              <i></i>
              <b></b>
              <em></em>
            </span>
            <strong>{label}</strong>
          </a>
        ))}
      </div>

      <div className="coordinates reveal">
        <p>Email: {EMAIL} / Phone: +1 (437) 422-4234 / Location: Waterloo, ON</p>
        <div className="contact-actions">
          <button className="pixel-button green" type="button" onClick={copyEmail}>
            {copied ? "COPIED!" : "COPY EMAIL"}
          </button>
          <a className="pixel-button brown" href={RESUME_URL} download>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

function RevealController() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}

export default function App() {
  const scroll = useScrollState();
  const [achievements, setAchievements] = useState([]);
  const [achievementToasts, setAchievementToasts] = useState([]);
  const [enderPearlCollected, setEnderPearlCollected] = useState(() => {
    try {
      return window.localStorage.getItem("kevin-ender-pearl") === "collected";
    } catch {
      return false;
    }
  });
  const unlockedAchievementsRef = useRef(new Set());

  const unlockAchievement = useCallback((title, detail = "", duration = 4200) => {
    if (unlockedAchievementsRef.current.has(title)) return;
    unlockedAchievementsRef.current.add(title);

    const id = `${title}-${Date.now()}`;
    setAchievements((current) => (current.includes(title) ? current : [...current, title]));
    setAchievementToasts((toasts) => [...toasts, { id, title, detail }]);
    window.setTimeout(() => {
      setAchievementToasts((toasts) => toasts.filter((toast) => toast.id !== id));
    }, duration);
  }, []);

  const collectEnderPearl = useCallback(() => {
    setEnderPearlCollected(true);
    try {
      window.localStorage.setItem("kevin-ender-pearl", "collected");
    } catch {
      // localStorage can be unavailable in some privacy modes.
    }
    unlockAchievement("Eye of Ender");
  }, [unlockAchievement]);

  const inspectProject = useCallback(
    () => {
      unlockAchievement("Inspected First Project");
    },
    [unlockAchievement]
  );

  useEffect(() => {
    if (scroll.active !== "spawn") {
      unlockAchievement("Started Mining");
    }

    if (scroll.active === "diamond") {
      unlockAchievement("Reached Diamond Layer");
    }
  }, [scroll.active, unlockAchievement]);

  return (
    <>
      <CustomCursor />
      <RevealController />
      <AchievementToasts toasts={achievementToasts} />
      <Navbar active={scroll.active} />
      <MiningScrollbar progress={scroll.progress} direction={scroll.direction} />
      <main>
        <Hero />
        <WoodAge />
        <Experience />
        <Leadership />
        <Projects onProjectInspect={inspectProject} />
        <SkillsAndChest enderPearlCollected={enderPearlCollected} onCollectEnderPearl={collectEnderPearl} />
        <Contact />
        <NetherPortalBonus enderPearlCollected={enderPearlCollected} onAchievement={unlockAchievement} />
      </main>
      <footer className="footer">
        <div className="save-file">
          <p>
            <span>World Name:</span>
            <strong>Kevin&apos;s Journey</strong>
          </p>
          <p>
            <span>Game Mode:</span>
            <strong>Survival</strong>
          </p>
          <p>
            <span>Current Quest:</span>
            <strong>Predicting the next play</strong>
          </p>
          <p>
            <span>Status:</span>
            <strong>In Progress...</strong>
          </p>
        </div>
      </footer>
    </>
  );
}
