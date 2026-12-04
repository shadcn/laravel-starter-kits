<script lang="ts">
    import { NavigationMenuList as NavigationMenuListPrimitive } from '@ui-sdk/svelte/navigation-menu';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof NavigationMenuListPrimitive> & { class?: string } = $props();
</script>

<NavigationMenuListPrimitive
    class={cn('group flex flex-1 list-none items-center justify-center gap-1', className)}
    {...rest}
/>
