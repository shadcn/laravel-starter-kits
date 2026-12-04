<script lang="ts">
    import { OTPInput } from '@ui-sdk/svelte/otp-input';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        value = $bindable(''),
        maxlength = 6,
        class: className = '',
        ...rest
    }: ComponentProps<typeof OTPInput> & {
        value?: string;
        maxlength?: number;
        class?: string;
    } = $props();
</script>

<OTPInput
    bind:value
    maxLength={maxlength}
    class={cn('relative flex items-center gap-2 has-disabled:opacity-50', className)}
    {...rest}
/>
