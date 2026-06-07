<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  icon: {
    type: [Object, Function],
    default: null
  },
  required: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  prefixText: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])

const updateValue = (event) => {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <div class="space-y-2">
    <label v-if="label" class="text-sm font-medium text-ink ml-1 flex justify-between">
      <span>{{ label }}</span>
      <slot name="label-right"></slot>
    </label>
    
    <div class="relative group">
      <!-- Prefix Text (e.g., Rp) -->
      <span v-if="prefixText" class="absolute left-6 top-1/2 -translate-y-1/2 text-sm font-black text-slate-400 group-focus-within:text-primary">
        {{ prefixText }}
      </span>
      
      <!-- Icon -->
      <component 
        v-else-if="icon" 
        :is="icon" 
        class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" 
      />

      <!-- Input Field -->
      <input 
        :value="modelValue"
        @input="updateValue"
        :type="type" 
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        class="w-full py-3.5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all"
        :class="[
          prefixText ? 'pl-14 pr-6 font-black' : (icon ? 'pl-12 pr-4' : 'px-6 font-bold'),
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        ]"
      />
    </div>
  </div>
</template>
