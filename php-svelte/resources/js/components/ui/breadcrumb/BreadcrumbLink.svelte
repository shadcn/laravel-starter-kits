<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAnchorAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils';

    let {
        children,
        render,
        class: className = '',
        ...rest
    }: HTMLAnchorAttributes & {
        children?: Snippet;
        /** Renders your own element, like a router link, with the props to spread on it. */
        render?: Snippet<[{ props: Record<string, unknown> }]>;
        class?: string;
    } = $props();

    const classes = $derived(cn('transition-colors hover:text-foreground', className));
</script>

{#if render}
    {@render render({ props: { ...rest, class: classes } })}
{:else}
    <a class={classes} {...rest}>
        {@render children?.()}
    </a>
{/if}
