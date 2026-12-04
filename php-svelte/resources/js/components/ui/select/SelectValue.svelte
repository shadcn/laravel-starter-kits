<script lang="ts">
    import { SelectValue as SelectValuePrimitive } from '@ui-sdk/svelte/select';
    import type { ComponentProps } from 'svelte';

    let props: ComponentProps<typeof SelectValuePrimitive> = $props();
</script>

<SelectValuePrimitive {...props} />
