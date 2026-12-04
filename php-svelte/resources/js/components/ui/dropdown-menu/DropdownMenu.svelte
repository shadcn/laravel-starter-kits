<script lang="ts">
    import { Menu } from '@ui-sdk/svelte/menu';
    import type { ComponentProps, Snippet } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        open = $bindable(false),
        class: className = '',
        children,
        ...rest
    }: ComponentProps<typeof Menu> & {
        class?: string;
        children?: Snippet;
    } = $props();
</script>

<div class={cn('relative', className)}>
    <Menu bind:open {...rest}>
        {@render children?.()}
    </Menu>
</div>
