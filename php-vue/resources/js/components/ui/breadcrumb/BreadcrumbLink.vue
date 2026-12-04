<script lang="ts" setup>
import type { HTMLAttributes } from "vue"
import { computed, useAttrs } from "vue"
import { cn } from "@/lib/utils"

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<{ class?: HTMLAttributes["class"] }>()

const slots = defineSlots<{
  default?: () => unknown
  render?: (scope: { props: Record<string, unknown> }) => unknown
}>()

const attrs = useAttrs()

const rendered = computed(() => ({
  ...attrs,
  "data-slot": "breadcrumb-link",
  "class": cn("hover:text-foreground transition-colors", props.class),
}))

// Renders the caller's element as this component's root element.
const Render = () => slots.render?.({ props: rendered.value })
</script>

<template>
  <Render v-if="$slots.render" />
  <a v-else v-bind="rendered">
    <slot />
  </a>
</template>
