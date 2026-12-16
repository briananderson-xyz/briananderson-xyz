<script lang="ts">
  import { page } from "$app/stores";
  import { browser } from "$app/environment";
  import SEO from "$lib/components/SEO.svelte";
  import type { ContentItem } from "$lib/types";
  import { addVariant, getVariant, getCanonicalUrl } from "$lib/utils/variantLink";
  import { reveal } from "$lib/actions/reveal";
  import { titleTransitionName } from "$lib/utils/transitionName";

  let { data }: { data: { posts: ContentItem[] } } = $props();
  const posts = $derived(data.posts);

  const variant = $derived(browser ? getVariant($page.url) : null);

  function displayDate(value: string): string {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC"
    }).format(new Date(`${value}T00:00:00.000Z`));
  }
</script>

<SEO
  title="Blog | Brian Anderson"
  description="Notes on building software, testing AI applications and fixing mistakes in my own tools."
  canonical={getCanonicalUrl("/blog/")}
/>

<section class="mx-auto max-w-6xl px-4 py-16">
  <div class="flex items-center gap-2 mb-6 font-mono text-skin-accent">
    <span>></span>
    <h1 class="text-3xl font-bold tracking-tight">./blog</h1>
  </div>
  <p class="font-mono text-skin-muted mb-8 border-l-2 border-skin-border pl-4">
    I write about the software I build, the mistakes I find and the decisions I’d make differently.
  </p>

  <nav aria-label="Start reading" class="mb-10 flex flex-wrap gap-x-5 gap-y-2 text-sm">
    <span class="font-bold text-skin-base">Start here</span>
    <a
      class="text-skin-accent underline"
      href={addVariant("/blog/which-code-did-the-tests-run-against/", variant)}
      >A fix during a test run</a
    >
    <a
      class="text-skin-accent underline"
      href={addVariant("/blog/make-agents-prove-their-facts/", variant)}
      >Two dates on a camp listing</a
    >
    <a
      class="text-skin-accent underline"
      href={addVariant("/blog/smoke-tests-are-not-ai-evals/", variant)}>My nursing job score</a
    >
  </nav>

  <div class="flex flex-col gap-1 font-mono">
    <div class="grid grid-cols-12 text-xs text-skin-muted uppercase tracking-wider mb-2 px-4">
      <div class="col-span-3 md:col-span-2">Timeline</div>
      <div class="col-span-9 md:col-span-10">Title / Description</div>
    </div>

    {#each posts as post, i}
      <div use:reveal={{ delay: i * 50 }}>
        <a
          href={addVariant(post.route, variant)}
          class="group grid grid-cols-12 gap-4 items-start p-4 hover:bg-skin-base/5 border-l-2 border-transparent hover:border-skin-accent transition-all rounded-r-lg"
        >
          <div
            class="col-span-3 md:col-span-2 text-xs text-skin-muted pt-1"
            data-testid="post-chronology"
          >
            {#if post.metadata.projectDate}
              <div class="font-semibold text-skin-base" data-testid="work-date">
                Work date<br />{displayDate(post.metadata.projectDate)}
              </div>
              <div class="mt-1 text-[0.68rem]">
                Published {displayDate(post.metadata.date)}
              </div>
            {:else if post.metadata.eventPeriod}
              <div class="font-semibold text-skin-base" data-testid="work-date">
                Work from<br />{post.metadata.eventPeriod}
              </div>
              <div class="mt-1 text-[0.68rem]">
                Published {displayDate(post.metadata.date)}
              </div>
            {:else}
              <div class="font-semibold text-skin-base">
                Published<br />{displayDate(post.metadata.date)}
              </div>
            {/if}
          </div>
          <div class="col-span-9 md:col-span-10">
            {#if post.metadata.featuredImage}
              <div class="mb-3">
                <img
                  src={post.metadata.featuredImage}
                  alt={post.metadata.featuredImageAlt || post.metadata.title}
                  loading="lazy"
                  decoding="async"
                  class="w-[65%] aspect-video my-2 mx-auto rounded border border-skin-border object-contain"
                />
              </div>
            {/if}
            <h2
              class="text-base text-skin-base group-hover:text-skin-accent font-bold transition-colors mb-1"
              style:view-transition-name={titleTransitionName(post.metadata.title)}
            >
              {post.metadata.title}
            </h2>
            {#if post.metadata.summary}
              <p class="text-sm text-skin-muted line-clamp-2">
                {post.metadata.summary}
              </p>
            {/if}
          </div>
        </a>
      </div>
    {/each}
  </div>
</section>
