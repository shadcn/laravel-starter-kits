<script lang="ts">
    import { NavigationMenu as NavigationMenuPrimitive } from '@ui-sdk/svelte/navigation-menu';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof NavigationMenuPrimitive> & { class?: string } = $props();
</script>

<NavigationMenuPrimitive
    class={cn('group/navigation-menu relative flex max-w-max flex-1 items-center justify-center', className)}
    {...rest}
/>
