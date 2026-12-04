<script lang="ts">
    import { NavigationMenuLink as NavigationMenuLinkPrimitive } from '@ui-sdk/svelte/navigation-menu';
    import type { ComponentProps } from 'svelte';

    let {
        href = '#',
        class: className = 'inline-flex items-center',
        ...rest
    }: ComponentProps<typeof NavigationMenuLinkPrimitive> & { class?: string } = $props();
</script>

<NavigationMenuLinkPrimitive {href} class={className} {...rest} />
