<script lang="ts">
    import { DrawerDescription } from '@ui-sdk/svelte/drawer';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof DrawerDescription> & { class?: string } = $props();
</script>

<DrawerDescription class={cn('text-sm text-muted-foreground', className)} {...rest} />
