<script lang="ts">
    import { DialogDescription as DialogDescriptionPrimitive } from '@ui-sdk/svelte/dialog';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof DialogDescriptionPrimitive> & { class?: string } = $props();
</script>

<DialogDescriptionPrimitive class={cn('text-sm text-muted-foreground', className)} {...rest} />
