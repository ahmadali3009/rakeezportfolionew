import type { Dict } from "@/dictionaries/types";

/**
 * Six portfolio pieces — Rakeez's own work.
 *
 * These replaced six invented case studies the old site shipped (RetailCo,
 * MedHealth, FinTech Solutions, TechCorp, FoodHub, CloudSync) together with
 * their stock imagery. A portfolio that credits fictional companies is worse
 * than one that credits none.
 *
 * IMAGES ARE OPTIONAL AND MOSTLY ABSENT. `file` is null for five of six: the
 * HR dashboard and the engagement dashboard both sit behind authentication, so
 * no honest screenshot can be taken of them, and the remaining three have no
 * public surface at all. A record with no image renders as a ruled index row —
 * the Services language — never a grey box or a stock stand-in.
 *
 * `cleared` gates whether a piece may NAME its client. The engagement dashboard
 * is built for Elm (the login page reads "Login with Elm Account", © 2025 Elm),
 * but naming a client without written clearance is a commercial risk, so it
 * stays anonymous and is described by sector until that is confirmed.
 *
 * OUTSTANDING CLIENT ITEMS
 *   - one image per piece
 *   - real copy for whatsappAutomation and marketingAutomation: their
 *     descriptions currently restate the name and claim no specific feature,
 *     because nothing more than the name was supplied. Do not embellish them.
 *   - Elm naming clearance
 */

export type ProjectCategory = "webDev" | "mobile" | "software" | "uiux";

export type Project = {
  id: keyof Dict["portfolio"]["projects"];
  category: ProjectCategory;
  /** null when there is no honest image to show. */
  file: string | null;
  /** Intrinsic size, required whenever `file` is set — prevents layout shift. */
  w: number | null;
  h: number | null;
  stack: readonly string[];
  client: string | null;
  cleared: boolean;
};

export const PROJECTS: ReadonlyArray<Project> = [
  {
    id: "rakeezHr",
    category: "software",
    file: "rakeez-hr.png",
    w: 1400,
    h: 900,
    stack: ["Next.js", "TypeScript", "PostgreSQL", "GOSI", "WPS"],
    client: null,
    cleared: false,
  },
  {
    id: "gamification",
    category: "webDev",
    file: null,
    w: null,
    h: null,
    stack: ["React", "TypeScript", "REST"],
    // Elm — withheld pending clearance. See the header note.
    client: null,
    cleared: false,
  },
  {
    id: "voiceAgent",
    category: "software",
    file: null,
    w: null,
    h: null,
    stack: ["LiveKit", "WebRTC", "Node.js"],
    client: null,
    cleared: false,
  },
  {
    id: "hrMobile",
    category: "mobile",
    file: null,
    w: null,
    h: null,
    stack: ["React Native", "TypeScript"],
    client: null,
    cleared: false,
  },
  {
    id: "whatsappAutomation",
    category: "software",
    file: null,
    w: null,
    h: null,
    stack: ["WhatsApp Business API", "Node.js"],
    client: null,
    cleared: false,
  },
  {
    id: "marketingAutomation",
    category: "software",
    file: null,
    w: null,
    h: null,
    stack: ["Node.js", "PostgreSQL"],
    client: null,
    cleared: false,
  },
];

/**
 * The four categories, in order of first appearance in PROJECTS.
 *
 * Derived rather than hand-listed so the filter tabs and the records cannot
 * drift apart: a category with no pieces never gets a tab, and adding a piece
 * in a new category adds its tab automatically.
 */
export const PROJECT_CATEGORIES: ReadonlyArray<ProjectCategory> = [
  ...new Set(PROJECTS.map((p) => p.category)),
];
