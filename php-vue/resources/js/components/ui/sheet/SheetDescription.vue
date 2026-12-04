<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { DrawerDescription } from "@ui-sdk/vue/drawer"
import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <DrawerDescription
    :class="cn('text-muted-foreground text-sm', props.class)"
  >
    <slot />
  </DrawerDescription>
</template>
