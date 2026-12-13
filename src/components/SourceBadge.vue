<script setup lang="ts">
import { computed } from 'vue';
import type { PriceSource } from '../types/pricing';

const props = defineProps<{
  source?: PriceSource;
  isOverridden?: boolean;
}>();

const badgeConfig = computed(() => {
  switch (props.source) {
    case 'UPC_SPECIFIC':
      return {
        label: 'Direct UPC Override',
        class: 'bg-emerald-100 text-emerald-800 border-emerald-300'
      };
    case 'COLORWAY_INHERITED':
      return {
        label: props.isOverridden ? 'Colorway Override' : 'Inherited from Colorway',
        class: 'bg-blue-100 text-blue-800 border-blue-300'
      };
    case 'PRODUCT_INHERITED':
      return {
        label: 'Inherited from Product',
        class: 'bg-purple-100 text-purple-800 border-purple-300'
      };
    case 'BASE_TICKET':
    default:
      return {
        label: 'Base Ticket Price',
        class: 'bg-gray-100 text-gray-700 border-gray-300'
      };
  }
});
</script>

<template>
  <span 
    :class="['source-badge', badgeConfig.class]"
    :title="badgeConfig.label"
  >
    {{ badgeConfig.label }}
  </span>
</template>

<style scoped>
.source-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.625rem;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 9999px;
  border: 1px solid;
  letter-spacing: 0.025em;
  white-space: nowrap;
}
.bg-emerald-100 { background-color: #ecfdf5; }
.text-emerald-800 { color: #065f46; }
.border-emerald-300 { border-color: #a7f3d0; }

.bg-blue-100 { background-color: #eff6ff; }
.text-blue-800 { color: #1e40af; }
.border-blue-300 { border-color: #bfdbfe; }

.bg-purple-100 { background-color: #faf5ff; }
.text-purple-800 { color: #6b21a8; }
.border-purple-300 { border-color: #e9d5ff; }

.bg-gray-100 { background-color: #f3f4f6; }
.text-gray-700 { color: #374151; }
.border-gray-300 { border-color: #d1d5db; }
</style>
