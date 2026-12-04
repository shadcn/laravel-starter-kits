<script lang="ts">
    import Check from '@lucide/svelte/icons/check';
    import {
        Checkbox as CheckboxPrimitive,
        CheckboxIndicator,
    } from '@ui-sdk/svelte/checkbox';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        checked = $bindable(false),
        class: className = '',
        ...rest
    }: ComponentProps<typeof CheckboxPrimitive> & { class?: string } = $props();
</script>

<CheckboxPrimitive
    bind:checked
    class={cn(
        'peer border-input data-checked:bg-primary data-checked:text-primary-foreground data-checked:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-lg border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
        className,
    )}
    {...rest}
>
    <CheckboxIndicator class="grid place-content-center text-current transition-none">
        <Check class="size-3.5" />
    </CheckboxIndicator>
</CheckboxPrimitive>
