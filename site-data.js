/* =====================================================================
   SITE CONTENT — edit this file to update the whole site.

   IMAGES: relative to the repo root. Each project's gallery looks for
   files at images/projects/<id>/1.jpg, 2.jpg, 3.jpg ... up to
   galleryCount. Until a real image exists at a given path, the page
   shows a labelled placeholder automatically — nothing ever looks
   broken while you're filling it in.

   REPORTS: optional. Projects with no "report" line show no report
   section. Where one is set, the PDF path is checked at page load. If the file doesn't exist yet, a placeholder box shows instead
   of a broken embed — just drop the PDF at that path later and it
   appears automatically, no code changes needed.
   ===================================================================== */

/* Raise this by 1 whenever an existing image file is replaced, so
   visitors' browsers fetch the new picture instead of a saved copy. */
const IMAGE_VERSION = 2;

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
    github: "https://github.com/jam0brien77",
    email: "obrienjamesmoate@gmail.com",
    stats: [
      { value: "2kN", label: "Engine fired — Race2Space 2026" },
      { value: "2nd + Best Newcomer", label: "Race2Space 2026 result" },
      { value: "130+", label: "Members led as CTO, ULAS HiPR" },
      { value: "DLR", label: "GRACE-C satellite mission, Bremen" }
    ]
  },
  about: {
    /* Fades between these in order, looping. */
    photos: ["images/about/1.jpg", "images/about/2.jpg"],
    text: "Final-year M.Eng Aeronautical Engineering student at the University of Limerick with a strong passion for propulsion and space.\n\nLed the project team of Ireland's first additively manufactured rocket engine. Currently leading a team of 40+ students developing a 9 km liquid rocket flight vehicle (EuRoC 2027) and CTO of a 130+ member rocketry society.\n\nI combine hands-on test engineering with large-team technical leadership, reinforced by space-sector experience at DLR (German Aerospace Center) on NASA's GRACE-C climate mission.",
    moreTitle: "Access to space, for all",
    moreText: "I study Aeronautical Engineering at the University of Limerick and am set to graduate with my M.Eng in May 2027.\n\nI love space, and I'm passionate about building access to space for all."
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
    doubleShots: [1, 2],
    tallShots: [3, 4],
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
    thumb: "images/projects/euroc/thumb.jpg",
    galleryCount: 4,
    wideCount: 2, /* first 2 gallery images show as full-width strips */
    tallShots: [3], /* these gallery images show uncropped at full height */
    doubleShots: [4],
    summary: "Leading propulsion for a 40+ person programme building a 9 km-altitude liquid rocket.",
    detail: "Leading propulsion engineering within a 40+ person, 9-sub-team programme building a liquid rocket targeting 9 km altitude. Directly responsible for feed system design, N2O/IPA injector sizing, and the thermal/cooling analysis of a 5 kN regeneratively-cooled chamber.",
    specs: [["Target altitude", "9 km"], ["Engine", "5 kN, regen-cooled"], ["Propellants", "N2O / IPA"], ["Team size", "40+ across 9 sub-teams"]]
  },
  {
    id: "dbf",
    tag: "Design, Build, Fly — University of Limerick",
    title: "Blended Wing Body Heavy-Lift UAV",
    role: "Weight, CG & Flight Stability",
    thumb: "images/projects/dbf/thumb.jpg",
    video: "images/projects/dbf/flight.mp4", /* optional: shown first in the gallery */
    videoPoster: "images/projects/dbf/flight-poster.jpg",
    galleryCount: 2,
    tallShots: [1, 2],
    summary: "An 8 kg fully composite heavy-lift UAV with an unconventional blended-wing-body layout, flown twice.",
    detail: "Part of a team that designed and built a fully composite, heavy-lift UAV with an unconventional blended-wing-body configuration, built to complete a set of specified missions. The 8 kg airframe completed 2 successful flights.\n\nMy role covered weight and CG management and flight stability. I built a 1/3-scale wind tunnel model of the airframe and tested it in UL's wind tunnel to extract aerodynamic coefficients experimentally, then compared these against a CFD model to validate the aircraft's stability characteristics.",
    specs: [["Airframe", "Fully composite"], ["Configuration", "Blended wing body"], ["Weight", "8 kg"], ["Flights", "2 successful"], ["Validation", "1/3-scale wind tunnel vs. CFD"]]
  },
  {
    id: "truss",
    tag: "Aerospace Structures — University of Limerick",
    title: "Ultra-Lightweight Carbon Fibre Truss Structure",
    role: "Structural Design & Testing",
    thumb: "images/projects/truss/thumb.jpg",
    galleryWidth: 640, /* optional: max gallery width in px */
    galleryCount: 3,
    tallShots: [1, 2],
    doubleShots: [3], /* uncropped, two columns wide on larger screens */
    summary: "A 200 g, 40 cm carbon-fibre-rod truss built to carry maximum load — held 10.7 kN (~1.2 ton) before failure.",
    detail: "Designed and built an ultra-lightweight truss structure from carbon fibre rods and 3D-printed ABS nodes, under a strict 200 g mass budget and 40 cm length constraint, with the objective of carrying as much axial load as possible before failure.\n\nThe final design held 10.7 kN (~1.2 ton) before failing — over 5,400 times the structure's own weight.",
    specs: [["Material", "Carbon fibre rods + 3D-printed ABS nodes"], ["Structure mass", "200 g"], ["Length", "40 cm"], ["Max load", "10.7 kN (~1.2 ton)"]]
  },
  {
    id: "feedsystem",
    tag: "Feed Systems",
    title: "Liquid Engine Test Stand",
    role: "Feed Systems Lead",
    thumb: "images/projects/feedsystem/thumb.jpg",
    galleryCount: 3,
    summary: "Led propellant tank pressurisation, cold-flow testing, and injector design for the feed system.",
    detail: "Led the feed systems team: propellant tank pressurisation architecture (regulated and blowdown options), cold-flow test methodology for back-calculating discharge coefficients, and cavitating injector/venturi design for N2O service.",
    specs: [["Propellants", "N2O / IPA"], ["Max tank pressure", "100 bar"], ["N2 supply", "300 bar"]]
  },
  {
    id: "solid-motor",
    tag: "IREC 2027 — Midland, Texas",
    title: "10 kN Solid Rocket Motor",
    role: "Mechanical Design",
    thumb: "images/projects/solid-motor/poster.jpg",
    galleryCount: 3,
    wideCount: 1,
    doubleShots: [2],
    summary: "Mechanical design of a 10 kN solid rocket motor, due to fly at IREC 2027 in Texas.",
    detail: "Designed the mechanical parts of a 10 kN solid rocket motor, due to fly at the International Rocket Engineering Competition (IREC) in Midland, Texas, in June 2027.\n\nMy work covers casing wall thickness, bolt sizing and bolted-joint failure modes, and O-ring selection.",
    specs: [["Thrust", "10 kN"], ["My scope", "Casing, bolted joints, O-ring seals"], ["Competition", "IREC 2027"], ["Location", "Midland, Texas"], ["Status", "In development"]]
  },
  {
    id: "l1-cert",
    tag: "Personal Project",
    title: "Level 1 High-Power Rocketry Certification",
    role: "Solo build",
    thumb: "images/projects/l1-cert/thumb.jpg",
    galleryCount: 1,
    tallShots: [1],
    summary: "Designed, built and flew a high-power rocket to 1.1 km on an H motor, earning Level 1 certification.",
    detail: "Designed, built and flew a high-power rocket to 1.1 km on an H motor, earning my Level 1 high-power rocketry certification.\n\nSimulated the rocket in OpenRocket, covering motor selection, ejection delay optimisation, and fin sizing vs. nose ballast for stability margin. Built a companion ESP32-based flight computer (MicroPython, MPU-6050 IMU) logging flight data to CSV.",
    specs: [["Altitude", "1.1 km"], ["Motor", "H class"], ["Result", "Level 1 certified"], ["Simulation", "OpenRocket"], ["Flight computer", "ESP32 + MPU-6050"]]
  },
  {
    id: "thesis",
    tag: "Masters Research",
    title: "AlSi10Mg at Elevated Temperature",
    role: "Self-proposed thesis",
    thumb: "images/projects/thesis/1.jpg",
    galleryCount: 0, /* no pictures yet: raise this when they are added */
    report: "reports/thesis.pdf",
    summary: "Investigating high-temperature mechanical properties of additively manufactured AlSi10Mg.",
    detail: "Self-proposed masters thesis investigating the mechanical properties of additively manufactured AlSi10Mg at elevated temperatures, via tensile testing of dogbone samples printed in vertical, horizontal, and 45-degree build orientations. Motivated by a near-absence of published high-temperature data for the alloy, found while designing a rocket combustor — aiming to publish as a reference for the amateur liquid propulsion community.",
    specs: [["Material", "LPBF AlSi10Mg"], ["Test type", "Tensile, multiple build orientations"]]
  }
];

const MODULES = [
  "Propulsion Systems", "Thermodynamics 1", "Aerospace Vibrations",
  "Aerodynamics 1 & 2", "Flight Mechanics", "Aircraft Flight Dynamics and Simulation", "Orbital Mechanics",
  "Mechanics of Solids 1 & 2", "Aerospace Structures", "Finite Element Analysis", "Non-Linear FEA", "Materials 1",
  "Aircraft Conceptual Design", "Aircraft Design", "Aircraft and Spacecraft Systems",
  "Foundations of Aircraft Leasing", "Airworthiness", "Design Build Fly 1 & 2",
  "Engineering Mathematics 1–5", "Statics", "Dynamics", "Heat Transfer", "Technical Communication for Engineers"
];
