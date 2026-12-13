<script setup lang="ts">
import { usePricingStore } from '../stores/pricingStore';
import type { PricingView } from '../types/pricing';

const store = usePricingStore();

const views: { id: PricingView; label: string; description: string }[] = [
  { id: 'DEFAULT', label: 'Default', description: 'Baseline Ticket Price' },
  { id: 'CURRENT', label: 'Current', description: 'Effective Today' },
  { id: 'UPCOMING', label: 'Upcoming', description: 'Scheduled Future Promos' }
];
</script>

<template>
  <div class="view-selector-container">
    <div class="segmented-control" role="tablist">
      <button
        v-for="v in views"
        :key="v.id"
        role="tab"
        :aria-selected="store.view === v.id"
        :class="['segment-btn', { active: store.view === v.id }]"
        @click="store.setView(v.id)"
      >
        <span class="segment-title">{{ v.label }}</span>
        <span class="segment-desc">{{ v.description }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.view-selector-container {
  display: flex;
  margin-bottom: 1.5rem;
}

.segmented-control {
  display: inline-flex;
  background-color: #f3f4f6;
  padding: 0.25rem;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
}

.segment-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 1.25rem;
  border: none;
  background: transparent;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 120px;
}

.segment-btn:hover {
  background-color: #e5e7eb;
}

.segment-btn.active {
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.segment-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #111827;
}

.segment-desc {
  font-size: 0.7rem;
  color: #6b7280;
  margin-top: 0.125rem;
}

.segment-btn.active .segment-title {
  color: #e11d48; /* Macy's / Brand red */
}
</style>
