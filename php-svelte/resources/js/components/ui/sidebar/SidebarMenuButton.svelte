<script lang="ts">
    import type { Snippet } from 'svelte';
    import { getContext } from 'svelte';
    import { cn } from '@/lib/utils';
    import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
    import { SIDEBAR_CONTEXT, type SidebarContext } from './context';

    type Size = 'default' | 'lg';
    type RenderProps = Record<string | symbol, unknown>;

    let {
        render,
        class: className = '',
        isActive = false,
        size = 'default',
        tooltip,
        children,
        ...rest
    }: {
        /** Renders your own element, like a link, with the props to spread on it. */
        render?: Snippet<[{ props: RenderProps }]>;
        class?: string;
        isActive?: boolean;
        size?: Size;
        tooltip?: string;
        children?: Snippet;
        [key: string]: unknown;
    } = $props();

    const { isMobile, state } = getContext<SidebarContext>(SIDEBAR_CONTEXT);

    const base =
        'peer/menu-button ring-sidebar-ring flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-hidden transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-data-[sidebar=menu-action]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-open:hover:bg-sidebar-accent data-open:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0';
    const sizeClasses: Record<Size, string> = {
        default: 'h-8 text-sm',
        lg: 'h-12 text-sm group-data-[collapsible=icon]:p-0!',
    };

    const classes = $derived.by(() => {
        const activeClasses = isActive ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground' : '';
        return cn(base, sizeClasses[size], activeClasses, className);
    });

    const buttonProps = $derived({
        class: classes,
        'data-slot': 'sidebar-menu-button',
        'data-sidebar': 'menu-button',
        'data-size': size,
        'data-active': isActive,
        ...rest,
    });
</script>

{#snippet button(props: RenderProps)}
    {#if render}
        {@render render({ props })}
    {:else}
        <button type="button" {...props}>
            {@render children?.()}
        </button>
    {/if}
{/snippet}

{#if tooltip}
    <Tooltip disabled={$state !== 'collapsed' || $isMobile}>
        <TooltipTrigger>
            {#snippet render({ props: triggerProps })}
                {@render button({ ...buttonProps, ...triggerProps })}
            {/snippet}
        </TooltipTrigger>
        <TooltipContent side="right" align="center">
            {tooltip}
        </TooltipContent>
    </Tooltip>
{:else}
    {@render button(buttonProps)}
{/if}
