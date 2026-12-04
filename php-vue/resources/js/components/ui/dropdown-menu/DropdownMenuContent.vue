<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { MenuContent } from "@ui-sdk/vue/menu"
import { cn } from "@/lib/utils"

const props = withDefaults(
  defineProps<{ sideOffset?: number, class?: HTMLAttributes["class"] }>(),
  {
    sideOffset: 4,
  },
)
</script>

<template>
  <MenuContent
    :side-offset="sideOffset"
    :class="cn('bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fill-mode-forwards data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--available-height) min-w-[8rem] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md', props.class)"
  >
    <slot />
  </MenuContent>
</template>
