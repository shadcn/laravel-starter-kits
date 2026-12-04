<script lang="ts">
    import { MenuGroup } from '@ui-sdk/svelte/menu';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof MenuGroup> & { class?: string } = $props();
</script>

<MenuGroup class={cn('flex flex-col', className)} {...rest} />
