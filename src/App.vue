<script setup lang="ts">
import { onMounted } from 'vue';
import { usePricingStore } from './stores/pricingStore';
import HeaderNav from './components/HeaderNav.vue';
import ViewSelector from './components/ViewSelector.vue';
import ProductPricingView from './views/ProductPricingView.vue';
import ColorwayPricingView from './views/ColorwayPricingView.vue';
import UpcPricingView from './views/UpcPricingView.vue';

const store = usePricingStore();

onMounted(() => {
  store.loadData();
});
</script>

<template>
  <div class="app-layout">
    <HeaderNav />

    <main class="main-content">
      <!-- Error Notification -->
      <div v-if="store.error" class="error-banner">
        <span>⚠️ {{ store.error }}</span>
        <button class="retry-btn" @click="store.loadData()">Retry</button>
      </div>

      <!-- Product Context Header Card -->
      <div v-if="store.summary" class="product-context-card">
        <div class="context-details">
          <span class="context-tenant-tag">{{ store.tenant }}</span>
          <h1 class="context-title">{{ store.summary.productName }}</h1>
          <div class="context-badges">
            <span class="badge">Product ID: <strong>{{ store.summary.productId }}</strong></span>
            <span class="badge">Colorways: <strong>{{ store.summary.colorwayCount }}</strong></span>
            <span class="badge">UPCs: <strong>{{ store.summary.upcCount }}</strong></span>
          </div>
        </div>
      </div>

      <!-- View Selector (Segmented: Default, Current, Upcoming) -->
      <ViewSelector />

      <!-- Main Navigation Tabs -->
      <div class="tabs-header" role="tablist">
        <button 
          role="tab"
          :class="['tab-btn', { active: store.activeTab === 'PRODUCT' }]"
          :aria-selected="store.activeTab === 'PRODUCT'"
          @click="store.setTab('PRODUCT')"
        >
          Product Pricing
          <span v-if="store.summary" class="tab-badge">1</span>
        </button>

        <button 
          role="tab"
          :class="['tab-btn', { active: store.activeTab === 'COLORWAY' }]"
          :aria-selected="store.activeTab === 'COLORWAY'"
          @click="store.setTab('COLORWAY')"
        >
          Colorway Pricing
          <span v-if="store.summary" class="tab-badge">{{ store.summary.colorwayCount }}</span>
        </button>

        <button 
          role="tab"
          :class="['tab-btn', { active: store.activeTab === 'UPC' }]"
          :aria-selected="store.activeTab === 'UPC'"
          @click="store.setTab('UPC')"
        >
          UPC Pricing
          <span v-if="store.summary" class="tab-badge">{{ store.summary.upcCount }}</span>
        </button>
      </div>

      <!-- Tab Content Views -->
      <div class="tab-content">
        <ProductPricingView v-if="store.activeTab === 'PRODUCT'" />
        <ColorwayPricingView v-else-if="store.activeTab === 'COLORWAY'" />
        <UpcPricingView v-else-if="store.activeTab === 'UPC'" />
      </div>
    </main>
  </div>
</template>

<style>
/* Global resets & typography */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background-color: #f8fafc;
  color: #1e293b;
  -webkit-font-smoothing: antialiased;
}
</style>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem;
}

.error-banner {
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #991b1b;
  padding: 0.875rem 1.25rem;
  border-radius: 0.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
}

.retry-btn {
  background-color: #991b1b;
  color: #ffffff;
  border: none;
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
}

.product-context-card {
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid #e2e8f0;
  margin-bottom: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.context-tenant-tag {
  display: inline-block;
  background: #1e293b;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.2rem 0.5rem;
  border-radius: 0.25rem;
  text-transform: uppercase;
  margin-bottom: 0.5rem;
}

.context-title {
  font-size: 1.5rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.75rem;
}

.context-badges {
  display: flex;
  gap: 0.75rem;
}

.badge {
  background-color: #f1f5f9;
  color: #475569;
  font-size: 0.8125rem;
  padding: 0.25rem 0.625rem;
  border-radius: 0.375rem;
}

.badge strong {
  color: #0f172a;
}

.tabs-header {
  display: flex;
  border-bottom: 2px solid #e2e8f0;
  margin-bottom: 1rem;
  gap: 0.5rem;
}

.tab-btn {
  background: transparent;
  border: none;
  padding: 0.75rem 1.25rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
}

.tab-btn:hover {
  color: #0f172a;
}

.tab-btn.active {
  color: #e11d48;
  border-bottom-color: #e11d48;
}

.tab-badge {
  background-color: #f1f5f9;
  color: #475569;
  font-size: 0.75rem;
  padding: 0.125rem 0.375rem;
  border-radius: 9999px;
}

.tab-btn.active .tab-badge {
  background-color: #ffe4e6;
  color: #e11d48;
}

.tab-content {
  min-height: 400px;
}
</style>
