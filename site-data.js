/* =====================================================================
   SITE CONTENT — edit this file to update the whole site.

   IMAGES: relative to the repo root. Each project's gallery looks for
   files at images/projects/<id>/1.jpg, 2.jpg, 3.jpg ... up to
   galleryCount. Until a real image exists at a given path, the page
   shows a labelled placeholder automatically — nothing ever looks
   broken while you're filling it in.

   REPORTS: each project's "report" path (a PDF) is checked at page
   load. If the file doesn't exist yet, a placeholder box shows instead
   of a broken embed — just drop the PDF at that path later and it
   appears automatically, no code changes needed.
   ===================================================================== */

const SITE = {
  hero: {
    tagline: "AERONAUTICAL ENGINEER — LIQUID ROCKET PROPULSION",
    name: "James O'Brien",
    intro: "Final-year M.Eng Aeronautical Engineering student (University of Limerick) and project lead on Ireland's first additively manufactured liquid bi-propellant rocket engine. Currently leading propulsion development for a 40+ person, 9 km liquid rocket programme, with direct engineering experience in space-systems testing at the German Aerospace Center (DLR).",
    /* Hero portrait rotation — crossfades through these in order, looping.
       Add 1 to N photos at images/hero/1.jpg, 2.jpg, ... A single entry
       just displays as a static photo (no crossfade). */
    photos: ["images/hero/1.jpg", "images/hero/2.jpg", "images/hero/3.jpg"],
    cvFile: "James-OBrien-CV.pdf",
    linkedin: "https://www.linkedin.com/in/james-obrien-88190a272/",
    email: "obrienjamesmoate@gmail.com",
    stats: [
      { value: "2kN", label: "Engine fired — Race2Space 2026" },
      { value: "2nd + Best Newcomer", label: "Race2Space 2026 result" },
      { value: "130+", label: "Members led as CTO, ULAS HiPR" },
      { value: "DLR", label: "GRACE-C satellite mission, Bremen" }
    ]
  },
  about: {
    photo: "images/about.jpg",
    text: "I got into aerospace after a parent-gifted intro flight in a Cessna 172 — I wanted to be a commercial pilot until I saw what flight school cost, so I went into aeronautical engineering instead. That turned into a path through rocket propulsion: I founded the propulsion department at ULAS HiPR, the rocketry division of my university's aeronautical society, and now serve as its CTO, leading a 130+ member team. I split my time between leading Lúin of Celtchar — Ireland's first additively manufactured liquid rocket engine — and EuRoC 2027, a 40-person programme building a 9 km liquid rocket. Alongside that I spent a placement at the German Aerospace Center (DLR) building and testing laser infrastructure for the GRACE-C satellite mission, and I serve in the Irish Reserve Defence Forces."
  }
};

const PROJECTS = [
  {
    id: "luin",
    tag: "Race2Space 2026 — UK Space Agency / Lockheed Martin",
    title: "Lúin of Celtchar",
    role: "Project Lead & Propulsion Lead",
    thumb: "images/projects/luin/1.jpg",
    galleryCount: 4,
    report: "reports/luin.pdf",
    summary: "Ireland's first additively manufactured liquid bi-propellant rocket engine, fired at 2 kN.",
    detail: "Led an 8-person team through the full design-build-test cycle of Ireland's first additively manufactured liquid bi-propellant (N2O/IPA) rocket engine, printed in AlSi10Mg. Owned injector sizing, feed system design, and structural analysis of the 3D-printed chamber flange (FEA factor of safety ~3.9), then took the engine to a live test firing and competition entry.\n\nThe engine placed 2nd overall and won Best Newcomer at Race2Space 2026.",
    specs: [["Propellants", "N2O / IPA"], ["Thrust", "2 kN"], ["Manufacturing", "SLM — Ireland's first"], ["Result", "2nd Overall · Best Newcomer"]]
  },
  {
    id: "euroc",
    tag: "European Rocketry Challenge 2027",
    title: "EuRoC 2027 — 9 km Liquid Rocket",
    role: "Project Lead, Propulsion",
    thumb: "images/projects/euroc/1.jpg",
    galleryCount: 4,
    report: "reports/euroc.pdf",
    summary: "Leading propulsion for a 40+ person programme building a 9 km-altitude liquid rocket.",
    detail: "Leading propulsion engineering within a 40+ person, 9-sub-team programme building a liquid rocket targeting 9 km altitude. Directly responsible for feed system design, N2O/IPA injector sizing, and the thermal/cooling analysis of a 5 kN regeneratively-cooled chamber.",
    specs: [["Target altitude", "9 km"], ["Engine", "5 kN, regen-cooled"], ["Propellants", "N2O / IPA"], ["Team size", "40+ across 9 sub-teams"]]
  },
  {
    id: "dlr",
    tag: "German Aerospace Center (DLR), Bremen",
    title: "GRACE-C Satellite Mission",
    role: "Engineering Intern, Institute of Quantum Technologies · Jun 2024 – Jan 2025",
    thumb: "images/projects/dlr/1.jpg",
    galleryCount: 3,
    report: "reports/dlr.pdf",
    summary: "Built and tested laser ground support equipment for a DLR/NASA climate satellite mission.",
    detail: "Part of the Optical Ground Support Equipment (OGSE) team delivering and testing laser infrastructure for the GRACE-C climate mission, including vacuum-compatible hardware and ISO 7 cleanroom testing.\n\nDesigned, built and tested Electronic Ground Support Equipment (EGSE) for a 4-axis vacuum-compatible laser mount, with LabVIEW-driven temperature control and picomotor/PSU control integration. Assisted the conceptual design of a Frequency Shifting Unit (acousto-optic modulators, amplifiers, signal generators), and re-designed a thermal control box for the NGGM mission with a self-tuning PID control loop across multiple sensors and panel heaters.\n\nBuilt an automated LabVIEW/MATLAB method for measuring 2D laser power distribution, and personally delivered hardware for third-party testing at SpaceTech GmbH.",
    specs: [["Mission", "GRACE-C (DLR / NASA)"], ["Environment", "ISO 7 cleanroom, vacuum hardware"], ["Tools", "LabVIEW, MATLAB"]]
  },
  {
    id: "feedsystem",
    tag: "Feed Systems",
    title: "Ireland's First Liquid Engine — Feed Systems",
    role: "Feed Systems Lead",
    thumb: "images/projects/feedsystem/1.jpg",
    galleryCount: 3,
    report: "reports/feedsystem.pdf",
    summary: "Led propellant tank pressurisation, cold-flow testing, and injector design for the feed system.",
    detail: "Led the feed systems team: propellant tank pressurisation architecture (regulated and blowdown options), cold-flow test methodology for back-calculating discharge coefficients, and cavitating injector/venturi design for N2O service.",
    specs: [["Propellants", "N2O / IPA"], ["Max tank pressure", "100 bar"], ["N2 supply", "300 bar"]]
  },
  {
    id: "solid-motor",
    tag: "IREC, Spaceport America",
    title: "10 kN Solid Rocket Motor",
    role: "Contributor",
    thumb: "images/projects/solid-motor/1.jpg",
    galleryCount: 3,
    report: "reports/solid-motor.pdf",
    summary: "Contributed to a 10 kN solid motor fielded at IREC in Texas.",
    detail: "Contributed to the development of a 10 kN solid rocket motor fielded at the Intercollegiate Rocket Engineering Competition (IREC), Spaceport America, Texas.",
    specs: [["Thrust", "10 kN"], ["Competition", "IREC"], ["Location", "Spaceport America, TX"]]
  },
  {
    id: "l1-cert",
    tag: "Personal Project",
    title: "Level 1 High-Power Rocketry Certification",
    role: "Solo build",
    thumb: "images/projects/l1-cert/1.jpg",
    galleryCount: 3,
    report: "reports/l1-cert.pdf",
    summary: "Amateur rocket with a custom ESP32 flight computer, simulated in OpenRocket.",
    detail: "Designed and simulated an amateur high-power rocket in OpenRocket, covering motor selection, ejection delay optimisation, and fin sizing vs. nose ballast for stability margin. Built a companion ESP32-based flight computer (MicroPython, MPU-6050 IMU) logging flight data to CSV.",
    specs: [["Simulation", "OpenRocket"], ["Flight computer", "ESP32 + MPU-6050"]]
  },
  {
    id: "thesis",
    tag: "Masters Research",
    title: "AlSi10Mg at Elevated Temperature",
    role: "Self-proposed thesis",
    thumb: "images/projects/thesis/1.jpg",
    galleryCount: 3,
    report: "reports/thesis.pdf",
    summary: "Investigating high-temperature mechanical properties of additively manufactured AlSi10Mg.",
    detail: "Self-proposed masters thesis investigating the mechanical properties of additively manufactured AlSi10Mg at elevated temperatures, via tensile testing of dogbone samples printed in vertical, horizontal, and 45-degree build orientations. Motivated by a near-absence of published high-temperature data for the alloy, found while designing a rocket combustor — aiming to publish as a reference for the amateur liquid propulsion community.",
    specs: [["Material", "LPBF AlSi10Mg"], ["Test type", "Tensile, multiple build orientations"]]
  }
];
