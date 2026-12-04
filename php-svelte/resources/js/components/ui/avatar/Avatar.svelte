<script lang="ts">
    import { Avatar as AvatarPrimitive } from '@ui-sdk/svelte/avatar';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof AvatarPrimitive> & { class?: string } = $props();
</script>

<AvatarPrimitive
    class={cn('relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full', className)}
    {...rest}
/>
