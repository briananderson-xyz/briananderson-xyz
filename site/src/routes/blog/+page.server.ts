import type { ContentMetadata } from "$lib/types";
import { parseContentMetadata } from "$lib/schemas/content";

export const prerender = true;

export const load = async () => {
  const modules = import.meta.glob("../../../content/blog/**/*.md", { eager: true });

  const posts = Object.entries(modules).map(([path, mod]) => {
    const m = mod as { metadata: ContentMetadata };
    return {
      metadata: parseContentMetadata(m.metadata, path),
      route: path.replace("../../../content", "").replace(".md", "")
    };
  });

  posts.sort(
    (a, b) => b.metadata.date.localeCompare(a.metadata.date) || a.route.localeCompare(b.route)
  );

  return { posts };
};
