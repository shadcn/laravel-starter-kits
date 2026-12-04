<script lang="ts">
    import { SelectGroup as SelectGroupPrimitive } from '@ui-sdk/svelte/select';
    import type { ComponentProps } from 'svelte';

    let props: ComponentProps<typeof SelectGroupPrimitive> = $props();
</script>

<SelectGroupPrimitive {...props} />
