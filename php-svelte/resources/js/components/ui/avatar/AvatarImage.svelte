<script lang="ts">
    import { AvatarImage as AvatarImagePrimitive } from '@ui-sdk/svelte/avatar';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof AvatarImagePrimitive> & { class?: string } = $props();
</script>

<AvatarImagePrimitive class={cn('aspect-square h-full w-full', className)} {...rest} />
