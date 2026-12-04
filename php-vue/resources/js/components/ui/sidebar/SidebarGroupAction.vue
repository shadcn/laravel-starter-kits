<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { computed, useAttrs } from "vue"
import { cn } from "@/lib/utils"

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()

const slots = defineSlots<{
  default?: () => unknown
  render?: (scope: { props: Record<string, unknown> }) => unknown
}>()

const attrs = useAttrs()

const rendered = computed(() => ({
  ...attrs,
  "data-slot": "sidebar-group-action",
  "data-sidebar": "group-action",
  "class": cn(
    'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 outline-hidden transition-transform focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0',
    'after:absolute after:-inset-2 md:after:hidden',
    'group-data-[collapsible=icon]:hidden',
    props.class,
  ),
}))

// Renders the caller's element as this component's root element.
const Render = () => slots.render?.({ props: rendered.value })
</script>

<template>
  <Render v-if="$slots.render" />
  <button v-else v-bind="rendered">
    <slot />
  </button>
</template>
