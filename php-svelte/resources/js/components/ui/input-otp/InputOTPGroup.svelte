<script lang="ts">
    import { OTPInputGroup } from '@ui-sdk/svelte/otp-input';
    import type { ComponentProps } from 'svelte';
    import { cn } from '@/lib/utils';

    let {
        class: className = '',
        ...rest
    }: ComponentProps<typeof OTPInputGroup> & { class?: string } = $props();
</script>

<OTPInputGroup class={cn('flex items-center', className)} {...rest} />
