import { parseContentMetadata } from "$lib/schemas/content";
import { projectSkills, projectVariants, type ProjectCatalogItem } from "$lib/utils/projectCatalog";

export const prerender = true;

export const load = async () => {
  const modules = import.meta.glob("/content/projects/**/*.md", { eager: true });
  const projects: ProjectCatalogItem[] = [];
  for (const [path, mod] of Object.entries(modules)) {
    const module = mod as { metadata: unknown };
    const metadata = parseContentMetadata(module.metadata, path);
    const slug = path.split("/").at(-1)?.replace(/\.md$/, "");
    if (!slug) throw new Error(`Unable to derive project slug from ${path}`);
    projects.push({
      metadata,
      route: path.replace("/content", "").replace(".md", ""),
      slug,
      variants: projectVariants(metadata),
      skills: projectSkills(metadata)
    });
  }
  const featured = [
    "station",
    "campfit",
    "openshift-migration",
    "discover-trident",
    "gfs-ordering-platform",
    "kontour"
  ];
  const rank = (slug: string) => {
    const index = featured.indexOf(slug);
    return index === -1 ? featured.length : index;
  };
  projects.sort(
    (a, b) =>
      rank(a.slug) - rank(b.slug) ||
      b.metadata.date.localeCompare(a.metadata.date) ||
      a.slug.localeCompare(b.slug)
  );

  return { projects };
};
