<script lang="ts">
    import { Label as LabelPrimitive } from '@ui-sdk/svelte/label';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof LabelPrimitive> & { class?: string } = $props();
</script>

<LabelPrimitive
    class={cn(
        'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
        className,
    )}
    {...rest}
/>
