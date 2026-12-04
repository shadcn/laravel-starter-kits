<script lang="ts">
    import { SelectSeparator as SelectSeparatorPrimitive } from '@ui-sdk/svelte/select';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className,
        ...restProps
    }: ComponentProps<typeof SelectSeparatorPrimitive> & { class?: string } = $props();
</script>

<SelectSeparatorPrimitive
    class={cn('bg-border pointer-events-none -mx-1 my-1 h-px', className)}
    {...restProps}
/>
