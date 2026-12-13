<script setup lang="ts">
import { ref } from 'vue';
import { usePricingStore } from '../stores/pricingStore';
import SourceBadge from '../components/SourceBadge.vue';
import type { ColorwayPricing } from '../types/pricing';

const store = usePricingStore();
const expandedRows = ref<Set<number>>(new Set());

function toggleRow(colorwayId: number) {
  if (expandedRows.value.has(colorwayId)) {
    expandedRows.value.delete(colorwayId);
  } else {
    expandedRows.value.add(colorwayId);
  }
}

function isExpanded(colorwayId: number): boolean {
  return expandedRows.value.has(colorwayId);
}
</script>

<template>
  <div class="colorway-view-root">
    <div v-if="store.loading" class="loading-state">
      <p>Loading Colorway Pricing...</p>
    </div>

    <div v-else-if="store.colorways.length > 0" class="table-container">
      <table class="pricing-table">
        <thead>
          <tr>
            <th style="width: 40px;"></th>
            <th>Colorway ID</th>
            <th>Colorway Name</th>
            <th>Effective Price</th>
            <th>Ticket Price</th>
            <th>Price Source</th>
            <th>Associated UPCs</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="cw in store.colorways" :key="cw.colorwayId">
            <!-- Parent Colorway Row -->
            <tr :class="['colorway-row', { expanded: isExpanded(cw.colorwayId) }]">
              <td class="toggle-cell">
                <button 
                  class="expand-btn" 
                  :aria-label="isExpanded(cw.colorwayId) ? 'Collapse UPCs' : 'Expand UPCs'"
                  @click="toggleRow(cw.colorwayId)"
                >
                  {{ isExpanded(cw.colorwayId) ? '▼' : '▶' }}
                </button>
              </td>
              <td class="font-mono font-bold">{{ cw.colorwayId }}</td>
              <td class="font-medium text-gray-900">{{ cw.colorwayName }}</td>
              <td class="price-cell font-bold text-gray-900">
                ${{ cw.effectivePrice?.toFixed(2) }}
              </td>
              <td class="ticket-cell text-gray-500">
                ${{ cw.ticketPrice?.toFixed(2) }}
              </td>
              <td>
                <SourceBadge :source="cw.priceSource" :is-overridden="cw.isOverridden" />
              </td>
              <td>
                <span class="upc-count-pill" @click="toggleRow(cw.colorwayId)">
                  {{ cw.upcCount }} UPCs
                </span>
              </td>
            </tr>

            <!-- Expanded Child UPC Rows (Accordion) -->
            <tr v-if="isExpanded(cw.colorwayId)" class="accordion-panel-row">
              <td colspan="7" class="accordion-panel-cell">
                <div class="nested-upc-wrapper">
                  <h4 class="nested-title">UPC Sellable Units for {{ cw.colorwayName }}</h4>
                  <table class="nested-upc-table">
                    <thead>
                      <tr>
                        <th>UPC Number</th>
                        <th>Variant / Size</th>
                        <th>Effective Price</th>
                        <th>Base Ticket</th>
                        <th>Price Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="upc in cw.upcs" :key="upc.upc">
                        <td class="font-mono text-gray-700">{{ upc.upc }}</td>
                        <td class="font-medium">{{ upc.upcName }}</td>
                        <td class="font-bold text-emerald-700">${{ upc.effectivePrice?.toFixed(2) }}</td>
                        <td class="text-gray-400 line-through">${{ upc.ticketPrice?.toFixed(2) }}</td>
                        <td>
                          <SourceBadge :source="upc.priceSource" :is-overridden="upc.isOverridden" />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <div v-else class="empty-state">
      <p>No colorways found for Product #{{ store.productId }}.</p>
    </div>
  </div>
</template>

<style scoped>
.colorway-view-root {
  margin-top: 1rem;
}

.table-container {
  background: #ffffff;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.pricing-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.875rem;
}

.pricing-table th {
  background-color: #f9fafb;
  color: #4b5563;
  font-weight: 600;
  padding: 0.875rem 1rem;
  border-bottom: 1px solid #e5e7eb;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.pricing-table td {
  padding: 1rem;
  border-bottom: 1px solid #f3f4f6;
  vertical-align: middle;
}

.colorway-row:hover {
  background-color: #fdfdfd;
}

.colorway-row.expanded {
  background-color: #f8fafc;
}

.expand-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
}

.expand-btn:hover {
  background-color: #e2e8f0;
}

.upc-count-pill {
  display: inline-block;
  background-color: #f1f5f9;
  color: #475569;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.25rem 0.625rem;
  border-radius: 9999px;
  cursor: pointer;
}

.upc-count-pill:hover {
  background-color: #e2e8f0;
}

.accordion-panel-cell {
  background-color: #f8fafc;
  padding: 1rem 2rem 1.5rem 3.5rem !important;
}

.nested-upc-wrapper {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  padding: 1rem;
}

.nested-title {
  font-size: 0.8125rem;
  font-weight: 700;
  color: #334155;
  margin: 0 0 0.75rem 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.nested-upc-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8125rem;
}

.nested-upc-table th {
  background-color: #f1f5f9;
  color: #64748b;
  font-size: 0.7rem;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid #e2e8f0;
}

.nested-upc-table td {
  padding: 0.625rem 0.75rem;
  border-bottom: 1px solid #f1f5f9;
}

.font-mono { font-family: monospace; }
.font-bold { font-weight: 700; }
.font-medium { font-weight: 500; }
.text-gray-900 { color: #111827; }
.text-gray-700 { color: #374151; }
.text-gray-500 { color: #6b7280; }
.text-gray-400 { color: #9ca3af; }
.text-emerald-700 { color: #047857; }
.line-through { text-decoration: line-through; }
</style>
