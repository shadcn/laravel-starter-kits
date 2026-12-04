<script lang="ts">
    import LoaderCircle from '@lucide/svelte/icons/loader-circle';
    import {
        Toast,
        ToastAction,
        ToastClose,
        ToastDescription,
        ToastRegion,
        ToastTitle,
        type ToastRegionProps,
    } from '@ui-sdk/svelte/toast';

    let { ...restProps }: ToastRegionProps = $props();
</script>

<ToastRegion
    side="bottom"
    align="end"
    class="toaster group"
    style="--normal-bg: var(--popover); --normal-text: var(--popover-foreground); --normal-border: var(--border);"
    {...restProps}
>
    {#snippet children(item)}
        <Toast>
            <span data-icon aria-hidden="true">
                {#if item.type === 'success'}
                    <svg viewBox="0 0 20 20" fill="currentColor" height="20" width="20">
                        <path
                            fill-rule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                            clip-rule="evenodd"
                        />
                    </svg>
                {:else if item.type === 'info'}
                    <svg viewBox="0 0 20 20" fill="currentColor" height="20" width="20">
                        <path
                            fill-rule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
                            clip-rule="evenodd"
                        />
                    </svg>
                {:else if item.type === 'warning'}
                    <svg viewBox="0 0 24 24" fill="currentColor" height="20" width="20">
                        <path
                            fill-rule="evenodd"
                            d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
                            clip-rule="evenodd"
                        />
                    </svg>
                {:else if item.type === 'error'}
                    <svg viewBox="0 0 20 20" fill="currentColor" height="20" width="20">
                        <path
                            fill-rule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                            clip-rule="evenodd"
                        />
                    </svg>
                {:else if item.type === 'loading'}
                    <LoaderCircle class="animate-spin" />
                {/if}
            </span>
            <div data-content>
                <ToastTitle data-title />
                {#if item.description}
                    <ToastDescription data-description />
                {/if}
            </div>
            {#if item.cancel}
                <ToastClose data-button data-cancel action={item.cancel.onCancel}>
                    {item.cancel.label}
                </ToastClose>
            {/if}
            {#if item.action}
                <ToastAction data-button />
            {/if}
        </Toast>
    {/snippet}
</ToastRegion>

<style>
    :global([data-slot='toast-region'].toaster) {
        --width: 356px;
        --offset: 32px;
        --gap: 14px;
        position: fixed;
        inset: auto var(--offset) var(--offset) auto;
        z-index: 999999999;
        width: var(--width);
        height: var(--toast-front-height);
        margin: 0;
        padding: 0;
        overflow: visible;
        border: 0;
        background: transparent;
        font-family:
            ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
            'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif,
            'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',
            'Noto Color Emoji';
    }

    :global([data-slot='toast-region'].toaster[data-expanded]) {
        height: calc(
            var(--toast-stack-height) + (var(--toast-count) - 1) * var(--gap)
        );
    }

    :global(.toaster [data-slot='toast']) {
        --y: calc(var(--toast-index) * var(--gap) * -1);
        position: absolute;
        inset-inline: 0;
        bottom: 0;
        z-index: calc(100 - var(--toast-index));
        display: flex;
        align-items: center;
        gap: 6px;
        box-sizing: border-box;
        height: var(--toast-height);
        padding: 16px;
        overflow: hidden;
        border: 1px solid var(--normal-border);
        border-radius: 8px;
        background: var(--normal-bg);
        color: var(--normal-text);
        box-shadow: 0 4px 12px #0000001a;
        font-size: 13px;
        list-style: none;
        outline: none;
        translate: var(--toast-swipe-x, 0px)
            calc(var(--y) + var(--toast-swipe-y, 0px));
        scale: calc(1 - var(--toast-index) * 0.05);
        transition-property: translate, scale, opacity, height;
        transition-duration: 400ms;
        user-select: none;
    }

    :global(.toaster [data-slot='toast']:not([data-front], [data-expanded])) {
        height: var(--toast-front-height);
    }

    :global(.toaster [data-slot='toast'][data-expanded]) {
        --y: calc(-1 * (var(--toast-offset) + var(--toast-index) * var(--gap)));
        scale: 1;
    }

    :global(.toaster [data-slot='toast'][data-starting-style]) {
        transition: none;
    }

    :global(.toaster [data-slot='toast'][data-starting-style][data-front]) {
        --y: 100%;
        opacity: 0;
    }

    :global(
        .toaster
            [data-slot='toast']:is(
                [data-starting-style]:not([data-front]),
                [data-ending-style]
            )
    ) {
        opacity: 0;
    }

    :global(.toaster [data-slot='toast'][data-swiping]) {
        transition: none;
    }

    :global(.toaster [data-slot='toast']:focus-visible) {
        box-shadow:
            0 4px 12px #0000001a,
            0 0 0 2px #0003;
    }

    :global(.toaster [data-icon]) {
        position: relative;
        display: flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: flex-start;
        width: 16px;
        height: 16px;
        margin-inline: -3px 4px;
    }

    :global(.toaster [data-icon]:empty) {
        display: none;
    }

    :global(.toaster [data-icon] svg) {
        width: 16px;
        height: 16px;
    }

    :global(.toaster [data-content]) {
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    :global(.toaster [data-title]) {
        font-weight: 500;
        line-height: 1.5;
    }

    :global(.toaster [data-description]) {
        font-weight: 400;
        line-height: 1.4;
    }

    :global(.toaster [data-button]) {
        display: flex;
        flex-shrink: 0;
        align-items: center;
        height: 24px;
        margin-left: auto;
        padding-inline: 8px;
        border: none;
        border-radius: 4px;
        background: var(--normal-text);
        color: var(--normal-bg);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
    }

    :global(.toaster [data-button][data-cancel]) {
        background: rgba(0, 0, 0, 0.08);
        color: var(--normal-text);
    }

    @media (max-width: 600px) {
        :global([data-slot='toast-region'].toaster) {
            --offset: 16px;
            inset-inline: var(--offset);
            width: auto;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        :global(.toaster [data-slot='toast']) {
            transition-property: opacity;
        }
    }
</style>
