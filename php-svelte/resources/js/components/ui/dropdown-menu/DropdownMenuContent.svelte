<script lang="ts">
    import { MenuContent } from '@ui-sdk/svelte/menu';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        align = 'start',
        side = 'bottom',
        sideOffset = 0,
        class: className = '',
        ...rest
    }: ComponentProps<typeof MenuContent> & { class?: string } = $props();
</script>

<MenuContent
    {align}
    {side}
    {sideOffset}
    class={cn(
        'z-50 min-w-48 rounded-md border bg-popover p-2 text-popover-foreground shadow-md',
        className,
    )}
    {...rest}
/>
