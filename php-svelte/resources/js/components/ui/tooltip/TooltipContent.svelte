<script lang="ts">
    import {
        TooltipArrow,
        TooltipContent as TooltipContentPrimitive,
    } from '@ui-sdk/svelte/tooltip';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        sideOffset = 4,
        children: content,
        ...rest
    }: ComponentProps<typeof TooltipContentPrimitive> & { class?: string } = $props();
</script>

<TooltipContentPrimitive
    {sideOffset}
    class={cn(
        'bg-foreground text-background animate-in fade-in-0 zoom-in-95 data-ending-style:animate-out data-ending-style:fill-mode-forwards data-ending-style:fade-out-0 data-ending-style:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--transform-origin) rounded-md px-3 py-1.5 text-xs text-balance',
        className,
    )}
    {...rest}
>
    {#snippet children(state)}
        {@render content?.(state)}
        <TooltipArrow
            class="size-2.5 rotate-45 rounded-[2px] bg-foreground data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1"
        />
    {/snippet}
</TooltipContentPrimitive>
