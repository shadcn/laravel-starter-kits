<script lang="ts">
    import X from '@lucide/svelte/icons/x';
    import { DrawerBackdrop, DrawerClose, DrawerContent } from '@ui-sdk/svelte/drawer';
    import type { ComponentProps, Snippet } from 'svelte';
    import { getContext } from 'svelte';
    import { cn } from '@/lib/utils';
    import { SHEET_CONTEXT, type SheetContext, type SheetSide } from './context';

    let {
        side = 'right',
        class: className = '',
        children,
        ...rest
    }: Omit<ComponentProps<typeof DrawerContent>, 'children'> & {
        side?: SheetSide;
        class?: string;
        children?: Snippet;
    } = $props();

    const context = getContext<SheetContext>(SHEET_CONTEXT);

    $effect.pre(() => {
        context.side = side;
    });

    const sizeClasses: Record<string, string> = {
        right: 'h-full w-3/4 sm:max-w-sm',
        left: 'h-full w-3/4 sm:max-w-sm',
        top: 'h-auto',
        bottom: 'h-auto',
    };
</script>

<DrawerBackdrop class="bg-black/50" />
<DrawerContent
    class={cn(
        'relative flex flex-col gap-4 overflow-y-auto border-none bg-background p-6 shadow-lg',
        sizeClasses[side] ?? sizeClasses.right,
        className,
    )}
    {...rest}
>
    <DrawerClose
        class="ring-offset-background focus-visible:ring-ring absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:pointer-events-none"
        aria-label="Close"
    >
        <X class="size-4" />
        <span class="sr-only">Close</span>
    </DrawerClose>
    {@render children?.()}
</DrawerContent>
