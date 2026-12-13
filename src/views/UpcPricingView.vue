<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePricingStore } from '../stores/pricingStore';
import SourceBadge from '../components/SourceBadge.vue';

const store = usePricingStore();
const searchQuery = ref<string>('');
const selectedColorwayFilter = ref<string>('ALL');

const uniqueColorways = computed(() => {
  const cws = new Set<string>();
  store.upcs.forEach(u => {
    if (u.colorwayName) cws.add(u.colorwayName);
  });
  return Array.from(cws);
});

const filteredUpcs = computed(() => {
  return store.upcs.filter(u => {
    const matchesColorway = selectedColorwayFilter.value === 'ALL' || u.colorwayName === selectedColorwayFilter.value;
    const matchesSearch = !searchQuery.value || 
      u.upc.toString().includes(searchQuery.value) || 
      u.upcName.toLowerCase().includes(searchQuery.value.toLowerCase());
    return matchesColorway && matchesSearch;
  });
});
</script>

<template>
  <div class="upc-view-root">
    <!-- Filter Bar -->
    <div class="filter-bar">
      <div class="filter-group">
        <label>Filter by Colorway:</label>
        <select v-model="selectedColorwayFilter" class="colorway-select">
          <option value="ALL">All Colorways</option>
          <option v-for="cw in uniqueColorways" :key="cw" :value="cw">{{ cw }}</option>
        </select>
      </div>

      <div class="filter-group">
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search by UPC or Size..." 
          class="search-input"
        />
      </div>
    </div>

    <!-- UPC Table -->
    <div v-if="store.loading" class="loading-state">
      <p>Loading UPC Pricing...</p>
    </div>

    <div v-else-if="filteredUpcs.length > 0" class="table-container">
      <table class="pricing-table">
        <thead>
          <tr>
            <th>UPC Number</th>
            <th>Colorway</th>
            <th>Size / Variant</th>
            <th>Effective Price</th>
            <th>Base Ticket</th>
            <th>Price Source</th>
            <th>Promotion</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="u in filteredUpcs" :key="u.upc">
            <td class="font-mono font-bold text-gray-900">{{ u.upc }}</td>
            <td class="text-gray-700 font-medium">{{ u.colorwayName }}</td>
            <td class="text-gray-800">{{ u.upcName }}</td>
            <td class="font-bold text-emerald-700 font-mono text-base">
              ${{ u.effectivePrice?.toFixed(2) }}
            </td>
            <td class="text-gray-400 line-through font-mono">
              ${{ u.ticketPrice?.toFixed(2) }}
            </td>
            <td>
              <SourceBadge :source="u.priceSource" :is-overridden="u.isOverridden" />
            </td>
            <td>
              <span v-if="u.activePromotion" class="promo-tag">
                {{ u.activePromotion.priceChangeNumber }}
              </span>
              <span v-else class="text-gray-400 text-xs">Standard</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-else class="empty-state">
      <p>No UPC sellable units match your filter criteria.</p>
    </div>
  </div>
</template>

<style scoped>
.upc-view-root {
  margin-top: 1rem;
}

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #ffffff;
  padding: 0.875rem 1.25rem;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
  margin-bottom: 1rem;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.875rem;
}

.filter-group label {
  font-weight: 600;
  color: #4b5563;
}

.colorway-select {
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid #d1d5db;
  background-color: #ffffff;
  color: #111827;
  font-size: 0.875rem;
  outline: none;
}

.search-input {
  padding: 0.375rem 0.75rem;
  border-radius: 0.375rem;
  border: 1px solid #d1d5db;
  font-size: 0.875rem;
  width: 240px;
  outline: none;
}

.search-input:focus, .colorway-select:focus {
  border-color: #e11d48;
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
  padding: 0.875rem 1rem;
  border-bottom: 1px solid #f3f4f6;
  vertical-align: middle;
}

.pricing-table tr:hover {
  background-color: #f9fafb;
}

.promo-tag {
  background-color: #fef2f2;
  color: #b91c1c;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.5rem;
  border-radius: 0.25rem;
  font-family: monospace;
}

.font-mono { font-family: monospace; }
.font-bold { font-weight: 700; }
.font-medium { font-weight: 500; }
.text-base { font-size: 1rem; }
.text-xs { font-size: 0.75rem; }
.text-gray-900 { color: #111827; }
.text-gray-800 { color: #1f2937; }
.text-gray-700 { color: #374151; }
.text-gray-400 { color: #9ca3af; }
.text-emerald-700 { color: #047857; }
.line-through { text-decoration: line-through; }
</style>
