export type ProjectCategory = "All" | "AI / ML" | "Web Dev" | "Java / Algorithms";

export interface SkillItem {
  name: string;
  devicon?: string;
  badge?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  technicalHighlight: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
  gradient: string;
  previewType: "cricket-dls" | "ai-ecommerce" | "algo-studio";
  caseStudy: {
    problemStatement: string;
    architecture: string[];
    challengesAndSolutions: string[];
    complexityAnalysis: {
      time: string;
      space: string;
      optimizationNote: string;
    };
  };
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  institution: string;
  badge: string;
  description: string;
  highlights: string[];
  type: "education" | "certification";
}

export const portfolioData = {
  seo: {
    title: "Vinayak Pandey | CSE (AI & ML) Undergraduate & Full-Stack Developer",
    description:
      "Portfolio of Vinayak Pandey — B.Tech CSE (AI & ML) student at Sanskriti University, Java & Full-Stack Developer, and algorithmic problem solver.",
    siteUrl: "https://vinayakpandey.dev",
    keywords: [
      "Vinayak Pandey",
      "AI ML Portfolio",
      "Java Developer",
      "Full Stack Developer",
      "Next.js Portfolio",
      "DSA Java",
      "Sanskriti University",
    ],
  },

  personal: {
    name: "Vinayak Pandey",
    monogram: "VP",
    initials: "VP",
    availabilityStatus: "Available for Software Engineering & AI/ML Internships",
    roleSubtitles: [
      "B.Tech CSE (AI & ML)",
      "Java & Full-Stack Developer",
      "Algorithmic Problem Solver",
    ],
    staticSubtitle:
      "B.Tech CSE (AI & ML) | Java & Full-Stack Developer | Algorithmic Problem Solver",
    bioHook:
      "I engineer scalable full-stack web applications and intelligent machine learning systems backed by clean, optimal code. Obsessed with algorithmic efficiency, modular system design, and turning complex logic into crisp user experiences.",
    location: "India (Open to Remote & On-Site Roles)",
    email: "vinayakpandey@gmail.com",
    resumePdfUrl: "/Vinayak_Pandey_Resume.pdf",
  },

  socials: {
    github: "https://github.com/vinayakpandey",
    linkedin: "https://www.linkedin.com",
    leetcode: "https://leetcode.com",
    geeksforgeeks: "https://www.geeksforgeeks.org/user/vinayakpandey",
    dsaRepo: "https://github.com/vinayakpandey/java-dsa-mastery",
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "DSA & Achievements", href: "#dsa" },
    { label: "Experience & Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  heroTerminal: {
    fileName: "DeveloperProfile.java",
    language: "java",
    profileObject: {
      name: "Vinayak Pandey",
      degree: "B.Tech CSE (AI & ML)",
      university: "Sanskriti University",
      semester: 5,
      primaryLanguages: ["Java", "Python", "TypeScript"],
      coreFocus: ["Full-Stack Engineering", "Machine Learning", "DSA"],
      openToInternships: true,
    },
  },

  about: {
    eyebrow: "About Me",
    heading: "Bridging Algorithmic Rigor with Modern Product Engineering",
    narrative:
      "I am a Semester 5 B.Tech Computer Science & Engineering (AI & ML) undergraduate at Sanskriti University with a strong foundation in Java, Data Structures & Algorithms, and modern full-stack web development. Whether I am optimizing a heuristic search algorithm like Alpha-Beta Pruning or building a responsive Next.js storefront, I care deeply about predictable performance, readable architecture, and measurable outcomes.",
    bentoCards: [
      {
        id: "focus",
        title: "Core Focus",
        metric: "AI/ML + Full-Stack",
        description:
          "Designing end-to-end web platforms powered by data-driven ML pipelines, clean REST APIs, and responsive UI systems.",
        tag: "Architecture",
      },
      {
        id: "dsa",
        title: "Problem Solving",
        metric: "350+ DSA Problems",
        numericTarget: 350,
        metricSuffix: "+",
        description:
          "Consistent problem solving in Java across LeetCode and GeeksforGeeks with focus on optimal time and space bounds.",
        tag: "LeetCode & GFG",
      },
      {
        id: "academic",
        title: "Academic Standing",
        metric: "Semester 5",
        description:
          "B.Tech CSE (Artificial Intelligence & Machine Learning) at Sanskriti University (2024 – 2028) with strong core CS fundamentals.",
        tag: "Sanskriti University",
      },
      {
        id: "mindset",
        title: "Engineering Mindset",
        metric: "O(log n) Craft",
        description:
          "Algorithmic optimization, clean object-oriented design, profiling bottlenecks early, and rapid full-stack prototyping.",
        tag: "Clean Systems",
      },
    ],
  },

  skills: [
    {
      id: "languages",
      title: "Languages",
      subtitle: "Strongly typed foundations & scripting fluency",
      items: [
        { name: "Java", devicon: "devicon-java-plain colored" },
        { name: "Python", devicon: "devicon-python-plain colored" },
        { name: "JavaScript", devicon: "devicon-javascript-plain colored" },
        { name: "TypeScript", devicon: "devicon-typescript-plain colored" },
        { name: "C", devicon: "devicon-c-plain colored" },
        { name: "C++", devicon: "devicon-cplusplus-plain colored" },
        { name: "SQL", devicon: "devicon-azuresqldatabase-plain colored" },
        { name: "HTML5", devicon: "devicon-html5-plain colored" },
        { name: "CSS3", devicon: "devicon-css3-plain colored" },
      ],
    },
    {
      id: "aiml",
      title: "AI & Machine Learning",
      subtitle: "Data modeling, classical ML & heuristic search",
      items: [
        { name: "NumPy", devicon: "devicon-numpy-plain colored" },
        { name: "Pandas", devicon: "devicon-pandas-plain colored" },
        { name: "Scikit-Learn", devicon: "devicon-scikitlearn-plain colored" },
        { name: "TensorFlow", devicon: "devicon-tensorflow-original colored" },
        { name: "PyTorch", devicon: "devicon-pytorch-original colored" },
        { name: "Minimax", badge: "Search" },
        { name: "Alpha-Beta Pruning", badge: "Optimization" },
        { name: "Genetic Algorithms", badge: "Evolutionary" },
      ],
    },
    {
      id: "web",
      title: "Web & Backend",
      subtitle: "Full-stack interfaces & scalable APIs",
      items: [
        { name: "React", devicon: "devicon-react-original colored" },
        { name: "Next.js", devicon: "devicon-nextjs-plain" },
        { name: "Node.js", devicon: "devicon-nodejs-plain colored" },
        { name: "Tailwind CSS", devicon: "devicon-tailwindcss-original colored" },
        { name: "REST APIs", badge: "HTTP / JSON" },
      ],
    },
    {
      id: "tools",
      title: "Core CS & Tools",
      subtitle: "Computer science theory & daily engineering workflow",
      items: [
        { name: "Data Structures & Algorithms", badge: "Java" },
        { name: "Object-Oriented Programming", badge: "OOP" },
        { name: "Operating Systems", badge: "Concurrency" },
        { name: "Git", devicon: "devicon-git-plain colored" },
        { name: "GitHub", devicon: "devicon-github-original" },
        { name: "Linux", devicon: "devicon-linux-plain" },
        { name: "VS Code", devicon: "devicon-vscode-plain colored" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "cricket-dls-engine",
      title: "Cricket Tournament & DLS Analytics Engine",
      category: "Java / Algorithms",
      summary:
        "Interactive ODI match & tournament simulation engine computing real-time Net Run Rate (NRR) standings and Duckworth-Lewis-Stern (DLS) rain-interrupted par scores.",
      technicalHighlight:
        "O(1) resource-table lookup with interpolated ball-by-ball par score recalibration and tie-breaker graph sorting.",
      techStack: ["Java", "TypeScript", "Next.js", "Resource Tables", "Tailwind CSS"],
      liveUrl: "https://cricket-dls-demo.vercel.app",
      repoUrl: "https://github.com/vinayakpandey/cricket-dls-analytics",
      gradient: "from-cyan-500/20 via-sky-500/10 to-indigo-500/20",
      previewType: "cricket-dls",
      caseStudy: {
        problemStatement:
          "Rain interruptions in limited-overs cricket require precise recalibration of target scores based on remaining overs and wickets lost, while tournament points tables need instant Net Run Rate recalculations across multi-team schedules.",
        architecture: [
          "Modular Java/TypeScript simulation core separating match state, over-by-over ball events, and DLS resource percentage matrices.",
          "Immutable state snapshots enabling instant 'what-if' rain interruption simulations at any ball index.",
          "Tournament standings comparator handling Points, Wins, NRR delta, and head-to-head tie-breakers cleanly.",
        ],
        challengesAndSolutions: [
          "Handling multiple mid-innings interruptions without drifting resource percentages: solved by tracking cumulative resource loss intervals rather than naive single-stop subtraction.",
          "Keeping NRR calculations exact for all-out innings: applied official ICC rule where all-out teams are divided by full quota overs.",
        ],
        complexityAnalysis: {
          time: "O(1) per ball par-score evaluation; O(T log T) for T-team standings sort",
          space: "O(W × O) precomputed resource table (10 wickets × 300 balls)",
          optimizationNote:
            "Pre-indexed resource matrix eliminates iterative integration during live over updates.",
        },
      },
    },
    {
      id: "ai-ecommerce-storefront",
      title: "AI-Powered E-Commerce Storefront",
      category: "AI / ML",
      summary:
        "Modern full-stack shopping experience featuring cosine-similarity product recommendations, smart search filtering, and a responsive multi-step checkout flow.",
      technicalHighlight:
        "Hybrid content-based recommendation engine paired with optimistic cart state and sub-100ms client filtering.",
      techStack: ["Next.js", "Python", "Scikit-Learn", "TypeScript", "Tailwind CSS", "REST APIs"],
      liveUrl: "https://ai-storefront-demo.vercel.app",
      repoUrl: "https://github.com/vinayakpandey/ai-ecommerce-storefront",
      gradient: "from-indigo-500/20 via-violet-500/10 to-fuchsia-500/20",
      previewType: "ai-ecommerce",
      caseStudy: {
        problemStatement:
          "Generic e-commerce catalogs suffer from poor product discovery and high bounce rates when users cannot quickly find complementary items tailored to their browsing context.",
        architecture: [
          "Next.js App Router frontend with server-rendered catalog pages and persistent client-side cart reducer.",
          "Python/Scikit-Learn TF-IDF + cosine similarity service generating precomputed top-K similar product vectors.",
          "RESTful recommendation endpoint with graceful fallback to category popularity when cold-starting new sessions.",
        ],
        challengesAndSolutions: [
          "Preventing recommendation latency on product detail navigation: precomputed sparse similarity vectors offline and cached top-K neighbors in JSON/API layer.",
          "Responsive checkout validation across mobile viewports: structured a progressive state machine with field-level feedback.",
        ],
        complexityAnalysis: {
          time: "O(1) cached recommendation fetch; O(N · D) offline TF-IDF cosine batch build",
          space: "O(N · K) storing top-K recommendations per catalog item",
          optimizationNote:
            "Moving vector similarity offline cut runtime API latency from ~140ms to <12ms.",
        },
      },
    },
    {
      id: "algorithm-visualizer-studio",
      title: "Algorithm Visualizer & Pathfinding Studio",
      category: "Web Dev",
      summary:
        "Interactive browser studio visualizing adversarial game-tree search (Minimax, Alpha-Beta Pruning), IDDFS, and weighted graph traversals in real time.",
      technicalHighlight:
        "Step-by-step deterministic execution generator that lets learners scrub forward/backward through pruned search branches.",
      techStack: ["React", "TypeScript", "Framer Motion", "Graph Algorithms", "Tailwind CSS"],
      liveUrl: "https://algo-studio-demo.vercel.app",
      repoUrl: "https://github.com/vinayakpandey/algorithm-visualizer-studio",
      gradient: "from-emerald-500/20 via-teal-500/10 to-cyan-500/20",
      previewType: "algo-studio",
      caseStudy: {
        problemStatement:
          "Students learning AI search and graph algorithms struggle to build intuition for recursion trees, alpha-beta cutoffs, and iterative deepening depth limits from static textbook diagrams.",
        architecture: [
          "Pure functional algorithm runners emitting immutable trace frames (node visited, active frontier, pruned branch, heuristic score).",
          "Timeline playback engine supporting variable speed, pause/resume, and frame-by-frame scrubbing.",
          "Interactive grid and tree canvas with live metrics comparing nodes expanded with vs. without Alpha-Beta pruning.",
        ],
        challengesAndSolutions: [
          "Avoiding UI thread freezes during deep search trees: yielded trace frames cleanly and capped synchronous batch size with frame-scheduling.",
          "Visualizing pruned subtrees unambiguously: color-coded alpha/beta bound updates directly on tree edges.",
        ],
        complexityAnalysis: {
          time: "O(b^(d/2)) effective branching with optimal Alpha-Beta move ordering vs. O(b^d) Minimax",
          space: "O(b · d) recursive stack for DFS/IDDFS; O(V + E) for graph adjacency list",
          optimizationNote:
            "Killer-move ordering heuristic reduced explored game-tree nodes by up to 68% in studio benchmarks.",
        },
      },
    },
  ] as ProjectItem[],

  dsaProfile: {
    eyebrow: "Competitive Programming & DSA",
    heading: "Algorithmic Problem Solving in Java",
    summary:
      "I treat Data Structures & Algorithms as an everyday engineering discipline—writing clean, modular Java solutions with deliberate attention to time complexity, memory footprint, and edge-case resilience.",
    coreStrengths: [
      {
        topic: "Arrays & Hashing",
        detail: "Prefix sums, Kadane's variants, monotonic invariants & frequency maps",
      },
      {
        topic: "Dynamic Programming",
        detail: "1D/2D tabulation, memoization, knapsack & state-space compression",
      },
      {
        topic: "Graphs & Trees",
        detail: "BFS/DFS, Dijkstra, Topological Sort, DSU & LCA traversals",
      },
      {
        topic: "Binary Search",
        detail: "Search-on-answer spaces, rotated arrays & lower/upper bound invariants",
      },
      {
        topic: "Sliding Window",
        detail: "Two-pointer shrinking windows & variable-length substring optimization",
      },
    ],
    platforms: [
      {
        name: "LeetCode",
        handle: "Java DSA",
        stat: "200+ Solved",
        highlight: "Focus on Medium/Hard DP, Graphs & Binary Search",
        url: "https://leetcode.com",
        accent: "amber",
      },
      {
        name: "GeeksforGeeks",
        handle: "@vinayakpandey",
        stat: "150+ Solved",
        highlight: "Consistent Java DSA & core CS practice streak",
        url: "https://www.geeksforgeeks.org/user/vinayakpandey",
        accent: "emerald",
      },
      {
        name: "GitHub DSA Vault",
        handle: "java-dsa-mastery",
        stat: "Clean Java Solutions",
        highlight: "Topic-wise solutions with complexity notes & test cases",
        url: "https://github.com/vinayakpandey/java-dsa-mastery",
        accent: "sky",
      },
    ],
  },

  education: [
    {
      id: "btech-cse",
      period: "2024 – 2028",
      title: "B.Tech in Computer Science & Engineering (AI & ML)",
      institution: "Sanskriti University",
      badge: "Semester 5 · Undergraduate",
      description:
        "Pursuing a specialized undergraduate curriculum in Artificial Intelligence and Machine Learning alongside core systems engineering and algorithmic foundations.",
      highlights: [
        "Data Structures & Algorithms (Java)",
        "Object-Oriented Programming in Java",
        "Operating Systems",
        "Probability & Statistics",
        "Artificial Intelligence",
      ],
      type: "education",
    },
    {
      id: "nptel-cert",
      period: "Verified Certification",
      title: "NPTEL Certified Course — Programming, DSA & AI Foundations",
      institution: "NPTEL (IIT / SWAYAM)",
      badge: "Academic Merit",
      description:
        "Completed proctored NPTEL coursework and assignments demonstrating consistent theoretical rigor and practical problem-solving accuracy.",
      highlights: [
        "Proctored National Examination",
        "Weekly Coding & Theoretical Assignments",
        "Core CS & Algorithmic Rigor",
      ],
      type: "certification",
    },
  ] as TimelineEntry[],

  contact: {
    eyebrow: "Get in Touch",
    heading: "Let's Build Something Meaningful",
    description:
      "I am actively looking for Software Engineering and AI/ML Internship opportunities, open-source collaborations, and challenging engineering problems. Drop a message and I will respond promptly.",
    availabilityNote: "Typical response time: within 24 hours",
    formspreeEndpoint: "", // Add your Formspree endpoint e.g. "https://formspree.io/f/xxxxxxx" for live backend POST
  },

  resume: {
    summary:
      "Computer Science (AI & ML) undergraduate at Sanskriti University (2024–2028) skilled in Java, Python, TypeScript, Next.js, and Machine Learning. Strong command of Data Structures & Algorithms and clean full-stack architecture.",
    highlights: [
      "Built Cricket Tournament & DLS Analytics Engine with O(1) resource interpolation and NRR calculator.",
      "Engineered AI-Powered E-Commerce Storefront with TF-IDF cosine-similarity recommendations.",
      "Created Algorithm Visualizer & Pathfinding Studio for Minimax, Alpha-Beta Pruning, IDDFS & graph traversals.",
      "Solved 350+ DSA problems in Java across LeetCode and GeeksforGeeks.",
    ],
  },
};
