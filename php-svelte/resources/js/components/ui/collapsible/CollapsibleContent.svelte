<script lang="ts">
    import { CollapsiblePanel } from '@ui-sdk/svelte/collapsible';
    import type { ComponentProps } from 'svelte';

    let props: ComponentProps<typeof CollapsiblePanel> = $props();
</script>

<CollapsiblePanel {...props} />
