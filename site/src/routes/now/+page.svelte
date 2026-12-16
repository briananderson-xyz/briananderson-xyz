<script lang="ts">
  import SEO from "$lib/components/SEO.svelte";
  import { page } from "$app/state";
  import { addVariant, getVariant, getCanonicalUrl } from "$lib/utils/variantLink";

  interface FocusItem {
    heading: string;
    href: string;
    body: string;
  }
  interface Props {
    data: {
      now: {
        title: string;
        description: string;
        updated: string;
        intro: string;
        focus: FocusItem[];
      };
    };
  }

  let { data }: Props = $props();

  const updatedLabel = $derived(
    new Date(`${data.now.updated}T00:00:00Z`).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC"
    })
  );
</script>

<SEO
  title={`${data.now.title} | Brian Anderson`}
  description={data.now.description}
  canonical={getCanonicalUrl("/now/")}
/>

<section class="mx-auto max-w-3xl px-4 py-16">
  <div class="flex items-center gap-2 mb-4 font-mono text-skin-accent">
    <span aria-hidden="true">&gt;</span>
    <h1 class="text-3xl font-bold tracking-tight">{data.now.title}</h1>
  </div>
  <p class="font-mono text-skin-muted mb-2 border-l-2 border-skin-border pl-4 leading-relaxed">
    {data.now.intro}
  </p>
  <p class="font-mono text-xs text-skin-muted/70 mb-12 pl-4">
    Last updated {updatedLabel}
  </p>

  <div class="space-y-10">
    {#each data.now.focus as item}
      <div
        class="border-l-2 border-skin-border pl-4 hover:border-skin-accent transition-colors group"
      >
        <h2
          class="font-mono font-bold text-skin-base mb-2 group-hover:text-skin-accent transition-colors"
        >
          <a class="underline underline-offset-4" href={addVariant(item.href, getVariant(page.url))}
            >{item.heading}</a
          >
        </h2>
        <p class="font-mono text-sm text-skin-muted leading-relaxed">{item.body}</p>
      </div>
    {/each}
  </div>

  <p class="font-mono text-xs text-skin-muted/70 mt-14 pt-6 border-t border-skin-border">
    <a
      href={addVariant("/projects/", getVariant(page.url))}
      class="text-skin-accent hover:underline">Browse projects</a
    >
    ·
    <a href={addVariant("/blog/", getVariant(page.url))} class="text-skin-accent hover:underline"
      >Read the blog</a
    >
  </p>
</section>
