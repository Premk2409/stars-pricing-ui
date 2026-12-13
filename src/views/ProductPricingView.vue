<script setup lang="ts">
import { usePricingStore } from '../stores/pricingStore';
import SourceBadge from '../components/SourceBadge.vue';

const store = usePricingStore();

function formatDate(dateStr?: string) {
  if (!dateStr) return 'Permanent / Ongoing';
  return new Date(dateStr).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
</script>

<template>
  <div class="product-view-root">
    <div v-if="store.loading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading Product Pricing...</p>
    </div>

    <div v-else-if="store.productPrice" class="pricing-card">
      <div class="card-header">
        <div>
          <span class="level-tag">PRODUCT LEVEL</span>
          <h2 class="item-title">{{ store.productPrice.itemName || 'Product #' + store.productPrice.businessId }}</h2>
          <div class="meta-row">
            <span>Product ID: <strong>{{ store.productPrice.businessId }}</strong></span>
            <span>Tenant: <strong>{{ store.productPrice.tenant }}</strong></span>
            <span>Currency: <strong>{{ store.productPrice.currency }}</strong></span>
          </div>
        </div>
        <div>
          <SourceBadge :source="store.productPrice.priceSource" :is-overridden="store.productPrice.isOverridden" />
        </div>
      </div>

      <div class="price-display-section">
        <div class="price-box">
          <span class="price-label">EFFECTIVE {{ store.view }} PRICE</span>
          <span class="price-amount">${{ store.productPrice.effectivePrice?.toFixed(2) }}</span>
        </div>

        <div v-if="store.productPrice.originalTicketPrice" class="ticket-box">
          <span class="ticket-label">TICKET BASE</span>
          <span class="ticket-amount">${{ store.productPrice.originalTicketPrice?.toFixed(2) }}</span>
        </div>

        <div v-if="store.productPrice.activePromotion" class="discount-badge">
          Save ${{ store.productPrice.activePromotion.saleValue?.toFixed(2) }}
        </div>
      </div>

      <!-- Promotion Details -->
      <div v-if="store.productPrice.activePromotion" class="promo-details">
        <h4 class="promo-heading">Promotion Information</h4>
        <div class="promo-grid">
          <div>
            <span class="grid-label">PCN / Change No:</span>
            <span class="grid-value font-mono">{{ store.productPrice.activePromotion.priceChangeNumber }}</span>
          </div>
          <div>
            <span class="grid-label">Event Type:</span>
            <span class="grid-value">{{ store.productPrice.activePromotion.eventType }}</span>
          </div>
          <div>
            <span class="grid-label">Effective Start:</span>
            <span class="grid-value">{{ formatDate(store.productPrice.activePromotion.startTime) }}</span>
          </div>
          <div>
            <span class="grid-label">Effective End:</span>
            <span class="grid-value">{{ formatDate(store.productPrice.activePromotion.endTime) }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <p>No pricing records found for Product #{{ store.productId }} under {{ store.view }} view.</p>
    </div>
  </div>
</template>

<style scoped>
.product-view-root {
  margin-top: 1rem;
}

.pricing-card {
  background: #ffffff;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  padding: 1.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-bottom: 1px solid #f3f4f6;
  padding-bottom: 1rem;
}

.level-tag {
  font-size: 0.7rem;
  font-weight: 700;
  color: #6b7280;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.item-title {
  font-size: 1.375rem;
  font-weight: 700;
  color: #111827;
  margin: 0.25rem 0 0.5rem 0;
}

.meta-row {
  display: flex;
  gap: 1.25rem;
  font-size: 0.8125rem;
  color: #4b5563;
}

.price-display-section {
  display: flex;
  align-items: baseline;
  gap: 1.5rem;
  padding: 1.5rem 0;
}

.price-box {
  display: flex;
  flex-direction: column;
}

.price-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #4b5563;
  text-transform: uppercase;
}

.price-amount {
  font-size: 2.5rem;
  font-weight: 800;
  color: #111827;
  line-height: 1.1;
}

.ticket-box {
  display: flex;
  flex-direction: column;
}

.ticket-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: #9ca3af;
  text-transform: uppercase;
}

.ticket-amount {
  font-size: 1.25rem;
  font-weight: 600;
  color: #9ca3af;
  text-decoration: line-through;
}

.discount-badge {
  background-color: #fee2e2;
  color: #991b1b;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.375rem 0.75rem;
  border-radius: 9999px;
}

.promo-details {
  background-color: #f9fafb;
  border-radius: 0.5rem;
  padding: 1rem 1.25rem;
  border: 1px solid #f3f4f6;
  margin-top: 1rem;
}

.promo-heading {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin: 0 0 0.75rem 0;
}

.promo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.75rem;
}

.grid-label {
  display: block;
  font-size: 0.75rem;
  color: #6b7280;
}

.grid-value {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1f2937;
}

.font-mono {
  font-family: monospace;
}

.empty-state {
  padding: 3rem;
  text-align: center;
  color: #6b7280;
  background: #f9fafb;
  border-radius: 0.5rem;
}
</style>
