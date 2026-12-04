<script lang="ts">
    import type { Snippet } from 'svelte';

    // Select content shows in the browser's top layer, so it renders in place.
    let { children }: { children?: Snippet; [key: string]: unknown } = $props();
</script>

{@render children?.()}
