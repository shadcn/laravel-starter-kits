<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { X } from "@lucide/vue"
import { DialogClose, DialogContent } from "@ui-sdk/vue/dialog"
import { cn } from "@/lib/utils"
import DialogOverlay from "./DialogOverlay.vue"

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <DialogOverlay />
  <DialogContent
    v-bind="$attrs"
    :class="
      cn(
        'data-open:animate-in data-closed:animate-out data-closed:fill-mode-forwards data-closed:fade-out-0 data-open:fade-in-0 fixed top-[50%] left-[50%] z-50 grid max-h-[calc(100dvh-4rem)] w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 overflow-y-auto border border-border bg-background p-6 shadow-lg duration-200 sm:rounded-lg md:w-full',
        props.class,
      )
    "
  >
    <slot />

    <DialogClose
      class="absolute top-4 right-4 p-0.5 transition-colors rounded-md hover:bg-secondary"
    >
      <X class="w-4 h-4" />
      <span class="sr-only">Close</span>
    </DialogClose>
  </DialogContent>
</template>
