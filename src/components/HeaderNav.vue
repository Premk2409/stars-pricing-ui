<script setup lang="ts">
import { ref } from 'vue';
import { usePricingStore } from '../stores/pricingStore';

const store = usePricingStore();
const searchInput = ref<string>(store.productId.toString());

function handleSearch() {
  const id = parseInt(searchInput.value, 10);
  if (!isNaN(id)) {
    store.setProductId(id);
  }
}
</script>

<template>
  <header class="header-root">
    <div class="header-container">
      <div class="brand-section">
        <div class="star-icon">★</div>
        <div class="brand-text">
          <span class="brand-name">STARS PRICING</span>
          <span class="brand-sub">Platform Management</span>
        </div>
      </div>

      <div class="controls-section">
        <!-- Tenant Switcher -->
        <div class="tenant-selector">
          <button 
            :class="['tenant-btn', { active: store.tenant === 'MCOM' }]"
            @click="store.setTenant('MCOM'); searchInput = '10001'"
          >
            MCOM (Macy's)
          </button>
          <button 
            :class="['tenant-btn', { active: store.tenant === 'BCOM' }]"
            @click="store.setTenant('BCOM'); searchInput = '20001'"
          >
            BCOM (Bloomingdale's)
          </button>
        </div>

        <!-- Product Search -->
        <div class="search-box">
          <input 
            v-model="searchInput" 
            type="text" 
            placeholder="Product ID (e.g. 10001)"
            @keydown.enter="handleSearch"
          />
          <button class="search-btn" @click="handleSearch">
            Lookup
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header-root {
  background-color: #111827;
  color: #ffffff;
  padding: 0.75rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand-section {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.star-icon {
  color: #e11d48; /* Red star */
  font-size: 1.75rem;
  line-height: 1;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.brand-sub {
  font-size: 0.75rem;
  color: #9ca3af;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.controls-section {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.tenant-selector {
  display: flex;
  background-color: #1f2937;
  padding: 0.25rem;
  border-radius: 0.375rem;
}

.tenant-btn {
  background: transparent;
  color: #9ca3af;
  border: none;
  padding: 0.375rem 0.875rem;
  font-size: 0.8125rem;
  font-weight: 600;
  border-radius: 0.25rem;
  cursor: pointer;
  transition: all 0.2s;
}

.tenant-btn.active {
  background-color: #e11d48;
  color: #ffffff;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.search-box input {
  background-color: #1f2937;
  border: 1px solid #374151;
  color: #ffffff;
  padding: 0.375rem 0.75rem;
  font-size: 0.875rem;
  border-radius: 0.375rem;
  outline: none;
  width: 180px;
}

.search-box input:focus {
  border-color: #e11d48;
}

.search-btn {
  background-color: #374151;
  color: #ffffff;
  border: none;
  padding: 0.375rem 0.875rem;
  font-size: 0.8125rem;
  font-weight: 600;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background 0.2s;
}

.search-btn:hover {
  background-color: #4b5563;
}
</style>
