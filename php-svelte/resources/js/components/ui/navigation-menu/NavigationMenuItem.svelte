<script lang="ts">
    import { NavigationMenuItem as NavigationMenuItemPrimitive } from '@ui-sdk/svelte/navigation-menu';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof NavigationMenuItemPrimitive> & { class?: string } = $props();
</script>

<NavigationMenuItemPrimitive class={cn('list-none', className)} {...rest} />
