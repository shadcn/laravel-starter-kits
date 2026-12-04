<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { OTPInputSlot } from "@ui-sdk/vue/otp-input"
import { cn } from "@/lib/utils"

const props = defineProps<{ index: number, class?: HTMLAttributes["class"] }>()
</script>

<template>
  <OTPInputSlot
    v-slot="{ state }"
    :index="index"
    :class="cn('data-active:border-ring data-active:ring-ring/50 data-active:aria-invalid:ring-destructive/20 dark:data-active:aria-invalid:ring-destructive/40 aria-invalid:border-destructive data-active:aria-invalid:border-destructive dark:bg-input/30 border-input relative flex h-9 w-9 items-center justify-center border-y border-r text-sm shadow-xs transition-all outline-none first:rounded-l-md first:border-l last:rounded-r-md data-active:z-10 data-active:ring-[3px]', props.class)"
  >
    {{ state.char }}
    <div v-if="state.hasFakeCaret" class="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div class="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
    </div>
  </OTPInputSlot>
</template>
