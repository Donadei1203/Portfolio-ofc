import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(["daniel-caesar", "aapm", "pulsepc"])("matches the project page for %s", (slug) => {
    const router = createRouter({ routeTree });
    const match = router.matchRoutes(`/projetos/${slug}`).at(-1);

    expect(match?.routeId).toBe("/projetos/$slug");
    expect(match?.params).toMatchObject({ slug });
  });
});
