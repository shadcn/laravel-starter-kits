<script lang="ts">
    import { AvatarFallback as AvatarFallbackPrimitive } from '@ui-sdk/svelte/avatar';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof AvatarFallbackPrimitive> & { class?: string } = $props();
</script>

<AvatarFallbackPrimitive
    class={cn(
        'flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground',
        className,
    )}
    {...rest}
/>
