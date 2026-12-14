const PROFILE_DATA = {
  name: "R ANANTHAKRISHNAN",
  lastUpdated: "Updated Dec 2026",
  badge: "MEP BIM & AUTOMATION",
  headline: "Hi, I’m Ananthakrishnan (Ananth).",
  bio: "Mechanical Engineer & MEP BIM Coordinator in Dubai (4.5+ yrs in UAE/GCC AEC). I lead multidisciplinary Revit & Navisworks coordination across high-rise and hospitality projects, and build custom C#/.NET, Python, and AI automation tools to strip repetitive QA and sheet work out of BIM delivery.",
  weather: {
    city: "Dubai",
    lat: 25.2048,
    lon: 55.2708
  },
  visitors: {
    endpoint: "https://spotify-1bit.ananthakr1620.workers.dev/visit",
    fallbackData: {
      totalVisits: 2,
      todayVisits: 2,
      countryCount: 2,
      cityCount: 2,
      latestVisit: { city: "Dubai", country: "United Arab Emirates", ts: Date.now() },
      cities: [
        { city: "Dubai", country: "United Arab Emirates", code: "AE", lat: 25.2, lon: 55.27, count: 1 },
        { city: "Kochi", country: "India", code: "IN", lat: 9.93, lon: 76.27, count: 1 }
      ],
      recent: [
        { city: "Dubai", country: "United Arab Emirates", ts: Date.now() },
        { city: "Kochi", country: "India", ts: Date.now() - 600000 }
      ],
      topCountries: [
        { name: "United Arab Emirates", count: 1 },
        { name: "India", count: 1 }
      ]
    }
  },
  spotify: {
    workerUrl: "https://spotify-1bit.ananthakr1620.workers.dev",
    fallbackTrack: {
      title: "After Hours",
      artist: "The Weeknd",
      url: "https://open.spotify.com/search/After%20Hours%20The%20Weeknd"
    },
    recommendations: [
      {
        title: "Dark Beach",
        artist: "Pastel Ghost",
        tag: "DARKWAVE",
        url: "https://open.spotify.com/search/Dark%20Beach%20Pastel%20Ghost"
      },
      {
        title: "Lost",
        artist: "CRIM3S",
        tag: "WITCH HOUSE",
        url: "https://open.spotify.com/search/Lost%20CRIM3S"
      },
      {
        title: "Kiss Land",
        artist: "The Weeknd",
        tag: "ALT R&B",
        url: "https://open.spotify.com/search/Kiss%20Land%20The%20Weeknd"
      },
      {
        title: "Memory Reboot",
        artist: "VØJ & Narvent",
        tag: "SYNTH",
        url: "https://open.spotify.com/search/Memory%20Reboot%20VOJ"
      },
      {
        title: "Goth",
        artist: "Sidewalks and Skeletons",
        tag: "DARKWAVE",
        url: "https://open.spotify.com/search/Goth%20Sidewalks%20and%20Skeletons"
      }
    ]
  },
  now: {
    FROM: "Kerala, India",
    WORK: "MEP BIM Lead / Coordinator @ ProBIM, Dubai (LOD 300–500)",
    BUILDING: "Revit MCP pipelines, Claude BIM skills & Revit 2024–2027 add-ins"
  },
  links: [
    { label: "CV / RESUME", href: "#cv", external: false, icon: "file" },
    { label: "LINKEDIN", href: "https://www.linkedin.com/in/ananthakrishnan-r-298698260", external: true, icon: "linkedin" },
    { label: "INSTAGRAM", href: "https://www.instagram.com/sloth.zip__", external: true, icon: "instagram" },
    { label: "EMAIL", href: "mailto:ananthakr1998@gmail.com", external: false, icon: "mail" }
  ],
  chapters: [
    {
      badge: "2016–2020",
      period: "2016 – 2020",
      title: "B.Tech in Mechanical Engineering",
      org: "Saintgits College of Engineering, Kottayam",
      summary: "Undergraduate engineering foundation in thermodynamics, fluid mechanics, HVAC systems, and CAD fundamentals.",
      highlights: [
        "Core mechanical engineering coursework in thermodynamics, heat transfer, fluid mechanics, and HVAC systems.",
        "Engineering drawing, 3D CAD fundamentals, and applied project work."
      ]
    },
    {
      badge: "2021–2022",
      period: "2021 – 2022",
      title: "Post Graduate Diploma in Mechanical BIM",
      org: "CADBIM",
      summary: "Specialized post-graduate training in MEP & Mechanical BIM modeling, coordination workflows, and Autodesk Revit standards.",
      highlights: [
        "Hands-on Autodesk Revit MEP modeling across HVAC, plumbing, drainage, and fire fighting systems.",
        "Multidisciplinary clash detection, shop drawing extraction, and BIM execution workflows."
      ]
    },
    {
      badge: "2022–2023",
      period: "Feb 2022 – May 2023",
      title: "BIM Modeler (MEP)",
      org: "Commandtech CAD & IT Pvt. Ltd.",
      summary: "Delivered LOD 300–400 HVAC, plumbing, and electrical modeling for NEOM Community Advanced Health Center, Shura & Sheybarah Islands, and Medore Residential Tower.",
      highlights: [
        "NEOM Community Advanced Health Center — LOD 300–400 mechanical and plumbing systems modeling.",
        "Shura & Sheybarah Islands and Medore Residential Tower — multidisciplinary MEP fabrication-ready models and sheet production."
      ]
    },
    {
      badge: "2023–2025",
      period: "Aug 2023 – Jan 2025",
      title: "BIM Coordinator",
      org: "Al-Khoory Solutions, Dubai",
      summary: "Managed ISO 19650 BIM 360 CDE workflows, multidisciplinary Navisworks clash resolution, and construction shop drawings across St. Regis Residences, Peninsula by Select Group, Seven City JLT, and Emaar Golf Grand.",
      highlights: [
        "ISO 19650 BIM 360 / ACC Common Data Environment management and federated model QA/QC.",
        "Navisworks clash resolution & construction shop drawings for St. Regis Residences, Peninsula by Select Group, Seven City JLT, and Emaar Golf Grand."
      ]
    },
    {
      badge: "2025–NOW",
      period: "Jan 2025 – Present",
      title: "MEP BIM Lead / Coordinator",
      org: "ProBIM Architectural Prospective Drawings Services LLC, Dubai",
      summary: "Leading multi-project MEP coordination across construction-stage developments (Velodrome, Masdar City M19B, Eywa Tower, MJL Phase 07, Nobu, Al Fahid Islands) and building internal Revit 2024–2027 & AI automation tools.",
      highlights: [
        "Leading construction-stage MEP coordination across Velodrome, Masdar City M19B, Eywa Tower, MJL Phase 07, Nobu, and Al Fahid Islands.",
        "Building internal Revit 2024–2027 C#/.NET plugins, Python QA tools, and AI/MCP automation pipelines."
      ]
    }
  ],
  lab: [
    {
      title: "Revit MCP",
      subtitle: "AI-driven sheet annotation, view setup & parameter QA across Revit 2024–2027",
      bullets: [
        "Model Context Protocol (MCP) bridge linking Claude with C#/.NET Revit API across Revit 2024–2027.",
        "Automates view setup, sheet tagging, and BEP/MIDP parameter compliance checks across multi-tower MEP models.",
        "Cuts repetitive sheet production and pre-submission QA cycles from hours to minutes."
      ]
    },
    {
      title: "Revit Claude Skills",
      subtitle: "Structured BIM coordination & QA/QC skill modules for AI agents",
      bullets: [
        "Structured Markdown skill modules tailored for HVAC, plumbing, drainage, and electrical BIM workflows.",
        "Enforces ISO 19650 naming conventions and UAE/GCC authority submission standards deterministically.",
        "Standardizes model health audits and QA/QC checks across BIM coordinators."
      ]
    },
    {
      title: "Revit & Navisworks Plugins",
      subtitle: "Custom C#/.NET (Framework 4.8 to .NET 10) workflow utilities",
      bullets: [
        "Custom C# / .NET Framework 4.8 to .NET 10 multi-target add-ins and Python reporting utilities.",
        "Automates batch PDF/DWG exports, shared parameter syncing, and Navisworks clash reporting.",
        "Maintains consistent schema and deliverable formatting across Revit & Navisworks 2024–2027."
      ]
    }
  ],
  hobbies: [
    { title: "GAMING", icon: "gamepad" },
    { title: "READING", icon: "book" },
    { title: "MUSIC", icon: "music" },
    { title: "FITNESS", icon: "bolt" },
    { title: "ANIME, MOVIES & SERIES", icon: "tv" },
    { title: "VIBE CODING & TINKERING", icon: "terminal" }
  ],
  cv: {
    role: "MEP BIM Lead / Coordinator // Dubai, UAE",
    email: "ananthakr1998@gmail.com",
    linkedin: "https://www.linkedin.com/in/ananthakrishnan-r-298698260",
    location: "Dubai, UAE",
    summary: "Mechanical Engineer and MEP BIM Lead/Coordinator with 4.5+ years delivering multi-disciplinary HVAC, plumbing, drainage, fire protection, and infrastructure packages (LOD 300–500) across high-profile UAE & Saudi developments. Combines ISO 19650 CDE governance, Navisworks clash resolution, shop drawings, as-built deliverables, and DM/DCD authority submissions with custom C#/.NET Revit & Navisworks plugins, Revit MCP sheet annotation automation, and Python QA/QC workflows across Revit & Navisworks 2024–2027.",
    skills: [
      "REVIT MEP (2024–2027)",
      "NAVISWORKS MANAGE",
      "ACC / BIM 360 (ISO 19650)",
      "SHOP DRAWINGS, AS-BUILT & DM / DCD SUBMISSIONS",
      "REVIT / NAVISWORKS PLUGINS (C# / .NET 4.8–10)",
      "REVIT MCP ANNOTATION AUTOMATION & PYTHON QA/QC"
    ],
    snapshot: [
      "MEP BIM Lead / Coordinator — ProBIM Architectural Prospective Drawings Services LLC, Dubai (Jan 2025 – Present): Leading multi-project MEP coordination, shop drawings, and authority submissions across sports & leisure venues, luxury hospitality, waterfront villas, master-planned communities, and commercial high-rise developments alongside internal Revit/Navisworks 2024–2027 plugins and MCP annotation automation.",
      "BIM Coordinator — Al-Khoory Solutions, Dubai (Aug 2023 – Jan 2025): Managed ISO 19650 BIM 360 CDE workflows, multidisciplinary clash resolution, shop drawings, and as-built deliverables across luxury branded residences, waterfront mixed-use towers, and high-rise residential developments.",
      "BIM Modeler (MEP) — Commandtech CAD & IT (Feb 2022 – May 2023): Delivered LOD 300–400 MEP models and coordinated shop drawings across healthcare facilities, luxury island resorts, and high-rise residential projects.",
      "B.Tech in Mechanical Engineering (Saintgits) · PG Diploma in Mechanical BIM (CADBIM)"
    ]
  }
};

const ICONS = {
  sun: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M11 2h2v3h-2V2zm0 17h2v3h-2v-3zM2 11h3v2H2v-2zm17 0h3v2h-3v-2zM5 5h2v2H5V5zm12 12h2v2h-2v-2zm0-12h2v2h-2V5zM5 17h2v2H5v-2zM9 7h6v2h2v6h-2v2H9v-2H7V9h2V7zm0 2v6h6V9H9z"/></svg>',
  moon: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M10 3h4v2h-2v2h-2v6h2v2h2v2h4v-2h2v4h-2v2H8v-2H6v-2H4V9h2V7h2V5h2V3z"/></svg>',
  play: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M7 4h2v2h2v2h2v2h2v1h2v2h-2v1h-2v2h-2v2H9v2H7V4z"/></svg>',
  music: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M9 4h11v12h-2v2h-4v-4h4V8h-7v10h-2v2H5v-4h4V4z"/></svg>',
  close: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M5 5h2v2h2v2h2v2h2V9h2V7h2V5h2v2h-2v2h-2v2h-2v2h2v2h2v2h2v2h-2v-2h-2v-2h-2v-2h-2v2H9v2H7v2H5v-2h2v-2h2v-2h2v-2H9V9H7V7H5V5z"/></svg>',
  arrowUpRight: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M7 5h12v12h-2V9h-2v2h-2v2h-2v2H9v2H7v-2h2v-2h2v-2h2V9h2V7H7V5z"/></svg>',
  linkedin: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h2v2H7V7zm0 4h2v6H7v-6zm4 0h6v6h-2v-4h-2v4h-2v-6z"/></svg>',
  instagram: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm10 2h2v2h-2V7zM9 9h6v6H9V9zm2 2v2h2v-2h-2z"/></svg>',
  mail: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 5h20v14H2V5zm2 2v2h2v2h2v2h2v2h4v-2h2v-2h2V9h2V7H4zm16 10v-6h-2v2h-2v2h-2v2h-4v-2H8v-2H6v-2H4v6h16z"/></svg>',
  file: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M4 2h10v2h2v2h2v2h2v14H4V2zm2 2v16h12V10h-6V4H6zm8 0v4h4V6h-2V4h-2zm-6 8h8v2H8v-2zm0 4h8v2H8v-2z"/></svg>',
  pulse: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M10 3h2v6h2v4h2v2h2v-4h4v2h-2v4h-2v2h-4v-2h-2v-4h-2v6H8v-6H6v-2H2v-2h6V7h2V3z"/></svg>',
  pin: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 2h8v2h2v2h2v6h-2v2h-2v2h-2v2h-2v4h-2v-4H8v-2H6v-2H4V6h2V4h2V2zm2 4v2H8v4h2v2h4v-2h2V8h-2V6h-4z"/></svg>',
  briefcase: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 3h8v2h2v2h4v14H2V7h4V5h2V3zm2 2v2h4V5h-4zM4 9v4h16V9H4zm0 6v4h16v-4h-6v2h-4v-2H4z"/></svg>',
  code: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 6h2v2H8v2H6v4h2v2h2v2H8v-2H6v-2H4v-4h2V8h2V6zm8 0h-2v2h2v2h2v4h-2v2h-2v2h2v-2h2v-2h2v-4h-2V8h-2V6zm-5 12h2v-4h2v-4h-2V6h-2v4H9v4h2v4z"/></svg>',
  tv: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M7 3h2v2h2v2h2V5h2V3h2v2h-2v2h7v13H2V7h7V5H7V3zM4 9v9h16V9H4zm3 2h10v5H7v-5z"/></svg>',
  terminal: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 4h20v16H2V4zm2 2v12h16V6H4zm2 3h2v2h2v2H8v2H6v-2h2v-2H6V9zm6 4h6v2h-6v-2z"/></svg>',
  gamepad: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 7h20v10h-2v2h-4v-2H8v2H4v-2H2V7zm2 2v6h16V9H4zm3 1h2v1h1v2H9v1H7v-1H6v-2h1v-1zm8 0h2v2h-2v-2zm2 2h2v2h-2v-2z"/></svg>',
  book: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 4h8v2h2V4h8v16h-8v-2h-2v2H3V4zm2 2v12h6V6H5zm8 0v12h6V6h-6z"/></svg>',
  bolt: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M12 2h4v4h-2v4h6v2h-2v2h-2v2h-2v2h-2v4H8v-6h2v-4H4v-2h2V8h2V6h2V4h2V2z"/></svg>',
  spotify: '<svg class="ui-icon" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" shape-rendering="crispEdges" aria-hidden="true"><path d="M8 2h8v2h4v4h2v8h-2v4h-4v2H8v-2H4v-4H2V8h2V4h4V2zm-2 7v2h3v-1h6v1h3V9h-3V8H9v1H6zm1 4v2h2v-1h6v1h2v-2h-2v-1H9v1H7zm1 4v2h2v-1h4v1h2v-2h-2v-1h-4v1H8z"/></svg>'
};
