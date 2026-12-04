<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { MenuSeparator } from "@ui-sdk/vue/menu"
import { cn } from "@/lib/utils"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <MenuSeparator
    :class="cn('bg-border -mx-1 my-1 h-px', props.class)"
  />
</template>
