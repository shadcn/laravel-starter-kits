<script lang="ts">
    import { MenuSeparator } from '@ui-sdk/svelte/menu';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof MenuSeparator> & { class?: string } = $props();
</script>

<MenuSeparator class={cn('my-1 h-px bg-border', className)} {...rest} />
