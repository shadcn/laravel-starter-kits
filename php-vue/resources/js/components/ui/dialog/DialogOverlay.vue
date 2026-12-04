<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { DialogBackdrop } from "@ui-sdk/vue/dialog"
import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <DialogBackdrop
    :class="cn('data-open:animate-in data-closed:animate-out data-closed:fill-mode-forwards data-closed:fade-out-0 data-open:fade-in-0 fixed inset-0 z-50 m-0 bg-black/80 duration-200', props.class)"
  />
</template>
