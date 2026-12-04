<script lang="ts">
    import { Separator as SeparatorPrimitive } from '@ui-sdk/svelte/separator';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        orientation = 'horizontal',
        ...rest
    }: ComponentProps<typeof SeparatorPrimitive> & { class?: string } = $props();

    const base = $derived(
        orientation === 'vertical'
            ? 'h-full w-px bg-border'
            : 'h-px w-full bg-border',
    );
</script>

<SeparatorPrimitive {orientation} class={cn('shrink-0', base, className)} {...rest} />
