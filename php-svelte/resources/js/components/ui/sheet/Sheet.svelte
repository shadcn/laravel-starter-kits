<script lang="ts">
    import { Drawer } from '@ui-sdk/svelte/drawer';
    import type { ComponentProps } from 'svelte';
    import { setContext } from 'svelte';
    import { SHEET_CONTEXT, type SheetContext, type SheetSide } from './context';

    let {
        open = $bindable(false),
        side,
        ...rest
    }: ComponentProps<typeof Drawer> & { side?: SheetSide } = $props();

    // SheetContent sets the side it opens from, so it can stay on the content as before.
    const context: SheetContext = $state({ side: 'right' });

    setContext(SHEET_CONTEXT, context);
</script>

<Drawer bind:open side={side ?? context.side} {...rest} />
