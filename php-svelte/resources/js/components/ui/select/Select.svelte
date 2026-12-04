<script lang="ts">
    import { Select as SelectPrimitive } from '@ui-sdk/svelte/select';
    import type { ComponentProps } from 'svelte';

    type SelectProps = Omit<
        ComponentProps<typeof SelectPrimitive>,
        'value' | 'defaultValue' | 'multiple' | 'onValueChange'
    > & {
        type?: 'single';
        value?: string;
        onValueChange?: (value: string) => void;
    };

    let {
        open = $bindable(false),
        value = $bindable(''),
        type: _type = 'single',
        onValueChange,
        ...restProps
    }: SelectProps = $props();

    // An empty string means nothing is selected.
    const getValue = () => value || null;
    const setValue = (next: unknown) => {
        value = typeof next === 'string' ? next : '';
    };
</script>

<SelectPrimitive
    bind:open
    bind:value={getValue, setValue}
    onValueChange={(next) => onValueChange?.(typeof next === 'string' ? next : '')}
    {...restProps}
/>
