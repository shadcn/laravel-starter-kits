<script lang="ts">
    import CheckIcon from '@lucide/svelte/icons/check';
    import {
        SelectItem as SelectItemPrimitive,
        SelectItemIndicator,
    } from '@ui-sdk/svelte/select';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className,
        value,
        label,
        children: childrenProp,
        ...restProps
    }: ComponentProps<typeof SelectItemPrimitive> & { class?: string } = $props();
</script>

<SelectItemPrimitive
    {value}
    {label}
    class={cn(
        "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 ps-2 pe-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className,
    )}
    {...restProps}
>
    {#snippet children(state)}
        <span class="absolute end-2 flex size-3.5 items-center justify-center">
            <SelectItemIndicator>
                <CheckIcon class="size-4" />
            </SelectItemIndicator>
        </span>
        {#if childrenProp}
            {@render childrenProp(state)}
        {:else}
            {label || value}
        {/if}
    {/snippet}
</SelectItemPrimitive>
