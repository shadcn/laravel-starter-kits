<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { NavigationMenuIndicator } from "@ui-sdk/vue/navigation-menu"
import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"] }>()
</script>

<template>
  <NavigationMenuIndicator
    :class="cn('data-visible:animate-in data-visible:fade-in not-data-visible:opacity-0 absolute top-[calc(var(--active-item-top)_+_var(--active-item-height))] left-(--active-item-left) z-[1] flex h-1.5 w-(--active-item-width) items-end justify-center overflow-hidden', props.class)"
  >
    <div class="bg-border relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm shadow-md" />
  </NavigationMenuIndicator>
</template>
