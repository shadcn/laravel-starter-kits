<script lang="ts">
    import {
        DialogBackdrop,
        DialogContent as DialogContentPrimitive,
    } from '@ui-sdk/svelte/dialog';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof DialogContentPrimitive> & { class?: string } = $props();
</script>

<DialogBackdrop class="fixed inset-0 z-50 m-0! bg-black/50" />
<DialogContentPrimitive
    class={cn(
        'fixed top-1/2 left-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-background p-6 shadow-lg',
        className,
    )}
    {...rest}
/>
