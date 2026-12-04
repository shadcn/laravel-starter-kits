<script lang="ts">
    import { DialogTitle as DialogTitlePrimitive } from '@ui-sdk/svelte/dialog';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof DialogTitlePrimitive> & { class?: string } = $props();
</script>

<DialogTitlePrimitive
    class={cn('text-lg font-semibold leading-none tracking-tight', className)}
    {...rest}
/>
