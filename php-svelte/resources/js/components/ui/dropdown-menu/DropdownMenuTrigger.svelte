<script lang="ts">
    import { MenuTrigger } from '@ui-sdk/svelte/menu';
    import type { ComponentProps } from 'svelte';

    let props: ComponentProps<typeof MenuTrigger> = $props();
</script>

<MenuTrigger {...props} />
