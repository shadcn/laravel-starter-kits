<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Check } from "@lucide/vue"
import { Checkbox, CheckboxIndicator } from "@ui-sdk/vue/checkbox"
import { cn } from "@/lib/utils"

type CheckedState = boolean | "indeterminate"

const props = withDefaults(defineProps<{
  modelValue?: CheckedState
  defaultValue?: CheckedState
  class?: HTMLAttributes["class"]
}>(), {
  modelValue: undefined,
  defaultValue: undefined,
})

const emits = defineEmits<{
  "update:modelValue": [value: CheckedState]
}>()
</script>

<template>
  <Checkbox
    :checked="modelValue"
    :default-checked="defaultValue"
    :class="
      cn('peer border-input data-checked:bg-primary data-checked:text-primary-foreground data-checked:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
         props.class)"
    @checked-change="(value: CheckedState) => emits('update:modelValue', value)"
  >
    <template #default="{ state }">
      <CheckboxIndicator
        class="grid place-content-center text-current transition-none"
      >
        <slot :state="state">
          <Check class="size-3.5" />
        </slot>
      </CheckboxIndicator>
    </template>
  </Checkbox>
</template>
