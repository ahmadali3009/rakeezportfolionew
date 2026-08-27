import type { Dict } from "@/dictionaries/types";

/**
 * The seven services, in the order they are offered.
 *
 * Each service's three sub-items live under DIFFERENT key names per service
 * (webDevelopment has `cms`, cloudSolutions has `devops`), so the sub-keys are
 * listed explicitly rather than derived. Typing `items` against the dictionary
 * shape means a renamed key fails the build instead of rendering blank.
 *
 * NOTE: dictionaries also carry a second, older service set
 * (services.webDev / customSoftware / mobileApps / uiux / ecommerce / consulting)
 * left over from an earlier copy pass. It is unused and deliberately not
 * referenced here — deleting it is a translator task, not a build task.
 */

type ServiceGroup =
  | "webDevelopment"
  | "softwareDevelopment"
  | "uiuxDesign"
  | "financialConsulting"
  | "digitalConsulting"
  | "maintenanceSupport"
  | "cloudSolutions";

/** Sub-item keys for one service: everything under it that is not prose. */
export type ServiceItem<K extends ServiceGroup> = Exclude<
  keyof Dict["services"][K],
  "title" | "description"
>;

type ServiceOf<K extends ServiceGroup> = {
  id: K;
  items: ReadonlyArray<ServiceItem<K>>;
};

/**
 * Distributed over the union rather than written as `{ id: ServiceGroup }` —
 * `keyof` across a union yields only the keys common to every member, which for
 * these seven is just title/description, so the non-distributed form types every
 * sub-item as `never`.
 */
export type Service = { [K in ServiceGroup]: ServiceOf<K> }[ServiceGroup];

export const SERVICES = [
  { id: "webDevelopment", items: ["customWebsites", "ecommerce", "cms"] },
  { id: "softwareDevelopment", items: ["customSoftware", "mobileApps", "desktopApps"] },
  { id: "uiuxDesign", items: ["userInterfaces", "prototyping", "designSystems"] },
  { id: "financialConsulting", items: ["transformation", "strategy", "businessAnalysis"] },
  { id: "digitalConsulting", items: ["digitalTransformation", "techStrategy", "businessAnalysis"] },
  { id: "maintenanceSupport", items: ["support247", "updates", "optimization"] },
  { id: "cloudSolutions", items: ["cloudMigration", "hosting", "devops"] },
] as const satisfies ReadonlyArray<Service>;
