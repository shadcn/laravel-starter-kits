<script lang="ts">
    import { SelectContent as SelectContentPrimitive } from '@ui-sdk/svelte/select';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className,
        sideOffset = 4,
        children: content,
        ...restProps
    }: ComponentProps<typeof SelectContentPrimitive> & { class?: string } = $props();
</script>

<SelectContentPrimitive
    {sideOffset}
    class={cn(
        'bg-popover text-popover-foreground data-open:animate-in data-ending-style:animate-out data-ending-style:fill-mode-forwards data-ending-style:fade-out-0 data-open:fade-in-0 data-ending-style:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-end-2 data-[side=right]:slide-in-from-start-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--available-height) min-w-[max(8rem,var(--anchor-width))] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-0 shadow-md',
        className,
    )}
    {...restProps}
>
    {#snippet children(state)}
        <div class="w-full scroll-my-1 p-1">
            {@render content?.(state)}
        </div>
    {/snippet}
</SelectContentPrimitive>
