<script lang="ts">
    import { SelectGroupLabel } from '@ui-sdk/svelte/select';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className,
        ...restProps
    }: ComponentProps<typeof SelectGroupLabel> & { class?: string } = $props();
</script>

<SelectGroupLabel class={cn('text-muted-foreground px-2 py-1.5 text-xs', className)} {...restProps} />
