<script lang="ts">
    import { DrawerTitle } from '@ui-sdk/svelte/drawer';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof DrawerTitle> & { class?: string } = $props();
</script>

<DrawerTitle class={cn('text-lg font-semibold text-foreground', className)} {...rest} />
