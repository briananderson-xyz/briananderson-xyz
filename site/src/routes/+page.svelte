<script lang="ts">
  import { getCanonicalUrl, getRedirectTarget } from "$lib/utils/variantLink";
  import Homepage from "$lib/components/Homepage.svelte";
  import { page } from "$app/stores";
  import { goto } from "$app/navigation";
  import { browser } from "$app/environment";
  import SEO from "$lib/components/SEO.svelte";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  const variant = $derived(browser ? $page.url.searchParams.get("v") : null);
  $effect(() => {
    if (browser && variant) {
      const target = getRedirectTarget("/", variant);
      if (target) {
        goto(target, { replaceState: true });
      }
    }
  });
</script>

<SEO
  title="Brian Anderson — AI Systems Architect & Enterprise Solutions Architect"
  description={data.resume.tagline}
  canonical={getCanonicalUrl("/")}
/>

<Homepage resume={data.resume} proofClaims={data.proofClaims} />
