<script lang="ts">
  import { Keyboard } from "lucide-svelte";

  interface Props {
    onOpenHelp: () => void;
  }

  let { onOpenHelp }: Props = $props();
</script>

<button
  type="button"
  onclick={onOpenHelp}
  class="flex items-center justify-center rounded p-2 text-skin-accent transition-colors hover:bg-skin-accent/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-skin-accent"
  aria-label="View keyboard shortcuts"
  aria-haspopup="dialog"
  title="Keyboard shortcuts"
>
  <Keyboard size={16} aria-hidden="true" />
</button>
