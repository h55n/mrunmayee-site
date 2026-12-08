window.PORTFOLIO_DATA = {
  person: {
    name: "Mrunmayee Daware",
    role: "AI Engineer",
    location: "Pune, India",
    email: "mrunmayeesdaware25@gmail.com",
    github: "https://github.com/Mrun25",
    x: "https://x.com/Mrunmayee_25",
    xHandle: "@Mrunmayee_25",
    githubUser: "Mrun25",
    linkedin: "https://www.linkedin.com/in/mrunmayee-daware-b270362a0/",
    resume: "assets/Mrunmayee_Daware_Resume.pdf",
    avatar: "assets/mrunmayee.jpg"
  },
  roles: ["AI engineer", "full-stack builder", "agent builder", "open-source contributor", "startup co-founder"],
  stats: [
    { value: 5, suffix: "", label: "AI systems shipped" },
    { value: 27, suffix: "", label: "upstream PRs" },
    { value: 4, suffix: "", label: "PRs merged" },
    { value: 2, suffix: "", label: "hackathon wins" }
  ],
  featured: [
    {
      id: "mneme", kind: "agent memory", title: "MNEME", sub: "Portable memory for AI agents · team build",
      blurb: "Won Monad Blitz Pune. Monetisable agent memory with a verified deletion proof (GDPR Art. 17) on Monad. I built the frontend, compliance UI, GDPR flows and Memory Market.",
      stack: ["TypeScript", "Next.js", "Solidity", "Monad", "MCP"],
      badge: "Winner", status: "Winner", preview: "assets/previews/mneme.jpg", live: "https://mneme-six.vercel.app", repo: "https://github.com/h55n/MNEME", hue: 255
    },
    {
      id: "detalks", kind: "wellness", title: "DeTalks", sub: "Student mental wellness · with Hassan",
      blurb: "My idea, built and pitched with Hassan. Self-guided tools, anonymous peer circles, supervised student companions and therapists, with two agents for check-ins and safety.",
      stack: ["React", "TypeScript", "Vite", "Tailwind"],
      badge: "1st Prize", status: "1st prize", live: "", repo: "https://github.com/h55n/Detalks", hue: 165,
      steps: [{ t: "Check in", d: "Disha opens a gentle conversation" }, { t: "Triage", d: "Five levels, no diagnosis" }, { t: "Support", d: "Peer circles and student companions" }, { t: "Hand off", d: "Kavach prepares a warm handoff" }]
    },
    {
      id: "hearth", kind: "companion", title: "Hearth", sub: "Emotionally intelligent AI companion",
      blurb: "A grounded, non-clinical companion with a dual-track safety layer and an agentic critic that rewrites weak replies before they reach the user.",
      stack: ["Python", "HuggingFace", "DistilBERT", "LoRA", "Groq"],
      status: "Live", preview: "assets/previews/hearth.jpg", live: "https://hearth-chat.vercel.app/", repo: "https://github.com/Mrun25/Hearth_Emotional-Companion", hue: 28
    },
    {
      id: "gisto", kind: "fintech", title: "GiSTo", sub: "GST ITC risk intelligence",
      blurb: "Supplier risk scoring, a CA dashboard, Telegram flows and a clean boundary for real GSP providers. One-command Docker setup.",
      stack: ["FastAPI", "PostgreSQL", "React", "Docker", "Mistral"],
      status: "Live", live: "https://gisto.vercel.app/", repo: "https://github.com/Mrun25/GiSTo", hue: 155,
      steps: [{ t: "Ingest", d: "Supplier filings and invoices" }, { t: "Score", d: "Supplier risk and ITC exposure" }, { t: "Review", d: "CA dashboard" }, { t: "Alert", d: "Telegram flows" }]
    },
    {
      id: "watchtower", kind: "dev tools", title: "WatchTower", sub: "Passive agent supervision for the IDE",
      blurb: "Maps code relationships, tracks changes and flags broken connections. The LLM is advisory only. 43 automated checks.",
      stack: ["Node.js", "VS Code API", "JavaScript", "Mistral"],
      status: "Open source", live: "", repo: "https://github.com/Mrun25/WatchTower", hue: 190,
      steps: [{ t: "Scan", d: "Map code relationships" }, { t: "Watch", d: "Track changes as you work" }, { t: "Flag", d: "Broken connections" }, { t: "Advise", d: "The LLM suggests, never decides" }]
    },
    {
      id: "thebate", kind: "web3", title: "TheBate", sub: "AI debate arena with on-chain staking",
      blurb: "Watch AI agents debate, stake on the winner. Built at Monad Blitz Pune V3 on Monad Testnet.",
      stack: ["TypeScript", "Monad", "Web3", "AI agents"],
      status: "Live", preview: "assets/previews/thebate.jpg", live: "https://the-bate.vercel.app", repo: "https://github.com/Mrun25/TheBate", hue: 215
    }
  ],
  moreProjects: [
    { title: "Niche Inbox", text: "Personalised daily news digest: NewsAPI to Mistral to Gmail OAuth2, live on AWS EC2.", link: "https://github.com/Mrun25/Niche-Inbox", tag: "Automation", lang: "Python" },
    { title: "Agentic Study Planner", text: "Memory-driven multi-agent planning with adaptive replanning and Google Calendar.", link: "https://github.com/Mrun25/Agentic-study-planner", tag: "Agents", lang: "Python" },
    { title: "Fraud Detection", text: "Rules, Isolation Forest, XGBoost and SHAP explanations with a monitoring dashboard.", link: "https://github.com/Mrun25/fraud-detection-nexoraa", tag: "ML", lang: "Python" },
    { title: "fumii", text: "Palm-sized desk AI companion. I worked on the LLM integration, prompts and personality.", link: "https://github.com/h55n/fumii", tag: "Team", lang: "TypeScript" },
    { title: "TipJar", text: "Permissionless on-chain tip wall on Ethereum Sepolia with MetaMask.", link: "https://github.com/Mrun25/TipJar", live: "https://tipjar-blue.vercel.app/", tag: "Web3", lang: "JavaScript" },
    { title: "Vaulted", text: "TapChart demo: patient-held health ID with time-limited sharing and FHIR R4 export.", link: "https://github.com/Mrun25/vaulted", live: "https://quiet-frangollo-c00211.netlify.app/", tag: "Health", lang: "HTML" }
  ],
  opensource: {
    repos: [
      { keys: ["BerriAI/litellm"], name: "BerriAI/litellm", what: "AI gateway for 100+ LLM APIs", detail: "Budget reset windows, Anthropic and Vertex usage and token counting, OpenAI reasoning markers, Responses API bridge, A2A params.", merged: 0, open: 14, closed: 0, url: "https://github.com/BerriAI/litellm/pulls?q=is%3Apr+author%3AMrun25" },
      { keys: ["konveyor/tackle2-ui"], name: "konveyor/tackle2-ui", what: "Konveyor migration UI", detail: "Confirm before deleting a custom migration target (merged). Keep custom rules filter across tabs. Fix report link wrapping.", merged: 1, open: 2, closed: 0, url: "https://github.com/konveyor/tackle2-ui/pulls?q=is%3Apr+author%3AMrun25" },
      { keys: ["kestra-io/blueprints", "kestra-io/kestra", "kestra-io/plugin-sent"], name: "kestra-io", what: "Workflow orchestration", detail: "An og-image-generator blueprint, plus fixes in Kestra core and plugins.", merged: 1, open: 0, closed: 2, url: "https://github.com/pulls?q=is%3Apr+author%3AMrun25+org%3Akestra-io" },
      { keys: ["sympy/sympy"], name: "sympy/sympy", what: "Computer algebra system", detail: "Zero polynomial for lcm(0, 0) in the pure-Python backend.", merged: 1, open: 0, closed: 0, url: "https://github.com/sympy/sympy/pull/30680" },
      { keys: ["sugarlabs/musicblocks"], name: "sugarlabs/musicblocks", what: "Music Blocks microworld", detail: "Darkened the tour window title bar to meet AA contrast.", merged: 1, open: 0, closed: 0, url: "https://github.com/sugarlabs/musicblocks/pull/9143" },
      { keys: ["Netflix/metaflow"], name: "Netflix/metaflow", what: "ML and data workflow framework", detail: "Stop caching caller-supplied task metadata in the datastore.", merged: 0, open: 1, closed: 0, url: "https://github.com/Netflix/metaflow/pull/3398" },
      { keys: ["jupyterlab/jupyterlab"], name: "jupyterlab/jupyterlab", what: "JupyterLab", detail: "Do not write metadata from a form built for another cell.", merged: 0, open: 1, closed: 0, url: "https://github.com/jupyterlab/jupyterlab/pull/20002" },
      { keys: ["marimo-team/marimo", "wagtail/wagtail", "ALwrity/ALwrity"], name: "marimo · wagtail · ALwrity", what: "Notebooks, CMS, content platform", detail: "Fixes for marimo missing-package alerts, Wagtail table blocks and ALwrity local dev.", merged: 0, open: 0, closed: 5, url: "https://github.com/Mrun25?tab=repositories&type=fork" }
    ]
  },
  experience: [
    {
      org: "Nimmee", role: "Co-founder", when: "2026 · Present", domain: "assets/logos/nimmee-blue.png", href: "https://nimmee.com", mark: "N", bg: "#111114", fg: "#f6f2ea",
      bullets: [
        "Co-founded Nimmee with Hassan Rehman and Deepak Bharadwaj: an AI brand and growth manager for local businesses that runs from WhatsApp and remembers everything about the business.",
        "Building Lineage, the first product: business memory that helps draft content and operational work, ahead of a closed business pilot.",
        "Own frontend, backend, testing and integration alongside Hassan: monthly planning, reminders, owner approvals, notifications, media generation, Hindi and Gujarati typography, and Instagram connection and insights.",
        "Pre-launch: the company is not yet incorporated and the repositories are private."
      ]
    },
    {
      org: "Crowdera Foundation", role: "Marketing Intern", when: "Internship", domain: "assets/logos/crowdera.png", href: "https://crowdera.co", mark: "C", bg: "#ffffff", fg: "#111111",
      bullets: [
        "Helped with marketing for the foundation's events, from how events are planned and managed to how they are promoted.",
        "Designed posters and other graphic material for campaigns and events.",
        "Picked up hands-on marketing across event management, poster creation and graphic design."
      ]
    },
    {
      org: "Open source", role: "Contributor", when: "2026", domain: "github.com", href: "https://github.com/search?q=author%3AMrun25+type%3Apr&type=pullrequests", mark: "OS", bg: "#1f6f43", fg: "#ffffff",
      bullets: [
        "{os.total} pull requests to other projects: {os.merged} merged, {os.open} open, {os.closed} closed.",
        "Merged into Konveyor tackle2-ui, Kestra, SymPy and Music Blocks, with fixes in review at LiteLLM, Metaflow and JupyterLab."
      ]
    },
    {
      org: "Hackathons", role: "Builder", when: "2025 – 2026", domain: "", mark: "H", bg: "#7a4a00", fg: "#ffffff",
      bullets: [
        "Overall Winner at Monad Blitz Pune with MNEME, built with a team in 24 hours.",
        "1st Prize at Hack for Humanity: Pune with DeTalks, and Top 10 National Finalist at IEEE CodeBhoomi Tech for Good 2026.",
        "Finalist at i-Hack, IIT Bombay E-Summit 2025. Also built TheBate (Monad Blitz Pune V3), fumii (Faraway Hackathon) and TapChart (Genspark meetup)."
      ]
    },
    {
      org: "Savitribai Phule Pune University", role: "B.E. Artificial Intelligence", when: "2023 – 2027", domain: "assets/logos/sppu.png", mark: "SP", bg: "#7a1f2b", fg: "#ffffff",
      bullets: [
        "Bachelor of Engineering in Artificial Intelligence. CGPA 9.71 / 10.",
        "Focus: LLM systems, agents, evaluation and production AI."
      ]
    }
  ],
  tech: [
    { label: "Languages", ids: [{ n: "Python", i: "python", c: "3776AB" }, { n: "TypeScript", i: "typescript", c: "3178C6" }, { n: "JavaScript", i: "javascript", c: "F7DF1E" }, { n: "R", i: "r", c: "276DC3" }, { n: "Solidity", i: "solidity", c: "auto" }] },
    { label: "AI & ML", ids: [{ n: "PyTorch", i: "pytorch", c: "EE4C2C" }, { n: "HuggingFace", i: "huggingface", c: "FFD21E" }, { n: "scikit-learn", i: "scikitlearn", c: "F7931E" }, { n: "XGBoost", i: "xgboost", c: "auto" }, { n: "Mistral", i: "mistralai", c: "FA520F" }, { n: "MCP", i: "modelcontextprotocol", c: "auto" }, { n: "LoRA / PEFT", i: "", c: "auto" }, { n: "RAG", i: "", c: "auto" }] },
    { label: "Frontend", ids: [{ n: "React", i: "react", c: "61DAFB" }, { n: "Next.js", i: "nextdotjs", c: "auto" }, { n: "Vite", i: "vite", c: "646CFF" }, { n: "Tailwind CSS", i: "tailwindcss", c: "06B6D4" }] },
    { label: "Backend", ids: [{ n: "Node.js", i: "nodedotjs", c: "5FA04E" }, { n: "FastAPI", i: "fastapi", c: "009688" }, { n: "Flask", i: "flask", c: "auto" }] },
    { label: "Data", ids: [{ n: "PostgreSQL", i: "postgresql", c: "4169E1" }, { n: "Supabase", i: "supabase", c: "3FCF8E" }, { n: "Neo4j", i: "neo4j", c: "4581C3" }, { n: "pandas", i: "pandas", c: "auto" }] },
    { label: "Infra", ids: [{ n: "Docker", i: "docker", c: "2496ED" }, { n: "AWS", i: "amazonaws", c: "FF9900" }, { n: "Vercel", i: "vercel", c: "auto" }, { n: "GitHub Actions", i: "githubactions", c: "2088FF" }, { n: "Git", i: "git", c: "F05032" }] },
    { label: "Web3", ids: [{ n: "Monad", i: "", c: "auto" }, { n: "Ethereum", i: "ethereum", c: "auto" }, { n: "Solidity", i: "solidity", c: "auto" }] }
  ],
  // LinkedIn highlights: native cards (no third-party embed, so they load on every phone).
  // Add a post: { url, author, date, text, image } and drop a picture in assets/highlights/.
  highlights: [
    {"url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7510002903642714114/", "author": "Hassan Rehman", "date": "Sep 2026", "text": "1st place at Hack for Humanity: Pune 🏆\n\nYesterday was my kind of chaos. My teammate Mrunmayee Daware and I walked into a hackathon and walked out with the win.\n\nWe built a mental health platform prototype in a few hours - journaling, check-ins, the…", "image": "assets/highlights/h1.jpg"},
    {"url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7479508974803795968/", "author": "Mrunmayee Daware", "date": "Jul 2026", "text": "Big milestone unlocked: Monad Blitz Pune (July 2026) — and we won! 🏆\n\nGrateful to the entire Monad community for putting together an incredible hackathon built around the agent economy. In just a few hours, we went from an idea to a working product…", "image": "assets/highlights/h2.jpg"},
    {"url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7512753742497239040/", "author": "Mrunmayee Daware", "date": "Oct 2026", "text": "Pune, AI, a mini hackathon, and a restaurant with a crazy theme. Yesterday was a fun mix 😄\n\nHassan Rehman, Tanishq Mhetras and I joined the Genspark meetup at The Great Indian Mix. The place had its own vibe, and we got to meet people, explore…", "image": "assets/highlights/h3.jpg"},
    {"url": "https://www.linkedin.com/feed/update/urn:li:share:7516154835881205761/", "author": "Mrunmayee Daware", "date": "Oct 2026", "text": "Excited to be part of #KestraHacktober!\n\nI've been contributing to open source for the past few months, and Kestra's Hacktober event was the perfect push to go deeper. I've registered, opened my first PR on the Kestra repo, and I'm planning to keep…", "image": ""},
    {"url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7485383695097364480/", "author": "Mrunmayee Daware", "date": "Jul 2026", "text": "AI agents forget everything when you switch models. We built MNEME to fix that.\n\nMNEME is sovereign, portable memory infrastructure for AI agents. Your agent's memory is tied to a DID you own, not locked inside a vendor's cloud. Switch from Claude…", "image": ""},
    {"url": "https://www.linkedin.com/feed/update/urn:li:ugcPost:7499673912897810432/", "author": "Mrunmayee Daware", "date": "Aug 2026", "text": "Pune Claude Code Meetup was exactly the kind of room you want to be in.\nReal builders, real conversations, no fluff, just people genuinely excited about what they're making with Claude.\nGrateful to Sumeet Doshi for organizing this and bringing the…", "image": "assets/highlights/h6.jpg"}
  ],
  hackathons: [
    { name: "Genspark meetup, Pune", result: "Built", kind: "built", project: "TapChart, a patient-held health ID clinic prototype", date: "Oct 2026", domain: "genspark.ai", url: "https://github.com/Mrun25/vaulted" },
    { name: "Hack for Humanity: Pune · The AI Collective", result: "1st prize", kind: "win", project: "DeTalks · my idea, built and pitched with Hassan", date: "Sep 2026", domain: "assets/logos/aic.png", url: "https://github.com/h55n/Detalks" },
    { name: "Monad Blitz Pune", result: "Winner", kind: "win", project: "MNEME · portable agent memory, built with a team in 24 hours", date: "Jul 2026", domain: "monad.xyz", url: "https://github.com/h55n/MNEME" },
    { name: "IEEE CodeBhoomi Tech for Good 2026", result: "Top 10 national", kind: "final", project: "DeTalks", date: "2026", domain: "ieee.org" },
    { name: "Monad Blitz Pune V3", result: "Built", kind: "built", project: "TheBate · AI debate arena with on-chain staking", date: "2026", domain: "monad.xyz", url: "https://github.com/Mrun25/TheBate" },
    { name: "Faraway Hackathon by Zuup", result: "Round 1 MVP", kind: "built", project: "fumii · AI and personality for a desk companion", date: "2026", domain: "", mark: "Z", bg: "#3a3a44", url: "https://github.com/h55n/fumii" },
    { name: "i-Hack, IIT Bombay E-Summit '25", result: "Finalist", kind: "final", project: "Certificate of excellence", date: "2025", domain: "assets/logos/iitb.png" }
  ],
  certs: [
    { title: "Google Responsible AI", sub: "Certification", domain: "google.com" },
    { title: "Google Gen AI Study Jam", sub: "Program", domain: "google.com" },
    { title: "Microsoft Data Analytics 101", sub: "Certification", domain: "microsoft.com" }
  ],
  now: [
    "Building Lineage at Nimmee",
    "Shipping LiteLLM fixes upstream",
    "Finishing B.E. in AI, 2027"
  ]
};
