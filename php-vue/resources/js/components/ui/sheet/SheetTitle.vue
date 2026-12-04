<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { DrawerTitle } from "@ui-sdk/vue/drawer"
import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <DrawerTitle
    :class="cn('text-foreground font-semibold', props.class)"
  >
    <slot />
  </DrawerTitle>
</template>
