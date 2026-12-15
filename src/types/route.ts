export type AppRoute =
  | { page: "home" }
  | { page: "about" }
  | { page: "work" }
  | { page: "resume" }
  | { page: "case"; projectId: string };

export function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, "").trim().replace(/\/+$/, "");
  if (!cleaned || cleaned === "home") return { page: "home" };
  if (cleaned === "about") return { page: "about" };
  if (cleaned === "work") return { page: "work" };
  if (cleaned === "resume") return { page: "resume" };
  if (cleaned.startsWith("work/")) {
    const projectId = decodeURIComponent(cleaned.slice("work/".length));
    if (projectId) return { page: "case", projectId };
  }
  return { page: "home" };
}

export function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case "home":
      return "#/";
    case "about":
      return "#/about";
    case "work":
      return "#/work";
    case "resume":
      return "#/resume";
    case "case":
      return `#/work/${encodeURIComponent(route.projectId)}`;
  }
}

export function isSameRoute(a: AppRoute, b: AppRoute): boolean {
  if (a.page !== b.page) return false;
  if (a.page === "case" && b.page === "case") {
    return a.projectId === b.projectId;
  }
  return true;
}
