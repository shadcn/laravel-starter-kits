<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { ChevronRight } from "@lucide/vue"
import { MenuSubTrigger } from "@ui-sdk/vue/menu"
import { cn } from "@/lib/utils"

const props = defineProps<{ class?: HTMLAttributes["class"], inset?: boolean }>()
</script>

<template>
  <MenuSubTrigger
    :data-inset="inset ? '' : undefined"
    :class="cn(
      'data-highlighted:bg-accent data-highlighted:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=\'size-\'])]:size-4 data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*=\'text-\'])]:text-muted-foreground',
      props.class,
    )"
  >
    <slot />
    <ChevronRight class="ml-auto size-4" />
  </MenuSubTrigger>
</template>
