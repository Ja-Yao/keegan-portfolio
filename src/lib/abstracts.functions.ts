import { createServerFn } from "@tanstack/react-start";

import { publications } from "@/lib/publications";
import { renderAbstractToHtml } from "@/lib/render-abstract";

let cachedAbstracts: Record<string, string> | null = null;

export const getPublicationAbstracts = createServerFn({ method: "GET" }).handler(
  () => {
    if (!cachedAbstracts) {
      cachedAbstracts = Object.fromEntries(
        publications.map((p) => [p.id, renderAbstractToHtml(p.abstract)])
      );
    }
    return cachedAbstracts;
  }
);
