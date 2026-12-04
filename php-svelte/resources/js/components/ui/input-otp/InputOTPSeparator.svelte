<script lang="ts">
    import Minus from '@lucide/svelte/icons/minus';
    import { OTPInputSeparator } from '@ui-sdk/svelte/otp-input';
    import type { ComponentProps } from 'svelte';

    let props: ComponentProps<typeof OTPInputSeparator> = $props();
</script>

<OTPInputSeparator {...props}>
    <Minus />
</OTPInputSeparator>
