<script lang="ts">
    import { Dialog as DialogPrimitive } from '@ui-sdk/svelte/dialog';
    import type { ComponentProps } from 'svelte';

    let {
        open = $bindable(false),
        ...rest
    }: ComponentProps<typeof DialogPrimitive> = $props();
</script>

<DialogPrimitive bind:open {...rest} />
