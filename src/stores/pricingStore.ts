import { defineStore } from 'pinia';
import { ref } from 'vue';
import { pricingApi } from '../services/pricingApi';
import type { 
  TenantCode, 
  PricingView, 
  ProductPricingSummary, 
  PriceDetail, 
  ColorwayPricing, 
  UpcPricing 
} from '../types/pricing';

export const usePricingStore = defineStore('pricing', () => {
  const tenant = ref<TenantCode>('MCOM');
  const productId = ref<number>(10001);
  const view = ref<PricingView>('CURRENT');
  const activeTab = ref<'PRODUCT' | 'COLORWAY' | 'UPC'>('PRODUCT');

  const summary = ref<ProductPricingSummary | null>(null);
  const productPrice = ref<PriceDetail | null>(null);
  const colorways = ref<ColorwayPricing[]>([]);
  const upcs = ref<UpcPricing[]>([]);

  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  async function loadData() {
    loading.value = true;
    error.value = null;

    try {
      // 1. Fetch Summary
      summary.value = await pricingApi.getProductSummary(tenant.value, productId.value);

      // 2. Fetch specific tab data
      if (activeTab.value === 'PRODUCT') {
        productPrice.value = await pricingApi.getProductPricing(tenant.value, productId.value, view.value);
      } else if (activeTab.value === 'COLORWAY') {
        colorways.value = await pricingApi.getColorwaysPricing(tenant.value, productId.value, view.value);
      } else if (activeTab.value === 'UPC') {
        upcs.value = await pricingApi.getUpcsPricing(tenant.value, productId.value, view.value);
      }
    } catch (err: any) {
      console.error('Failed to load pricing data', err);
      error.value = err.response?.data?.message || err.message || 'Failed to connect to Pricing API';
    } finally {
      loading.value = false;
    }
  }

  function setTenant(newTenant: TenantCode) {
    tenant.value = newTenant;
    productId.value = newTenant === 'MCOM' ? 10001 : 20001;
    loadData();
  }

  function setView(newView: PricingView) {
    view.value = newView;
    loadData();
  }

  function setTab(newTab: 'PRODUCT' | 'COLORWAY' | 'UPC') {
    activeTab.value = newTab;
    loadData();
  }

  function setProductId(id: number) {
    productId.value = id;
    loadData();
  }

  return {
    tenant,
    productId,
    view,
    activeTab,
    summary,
    productPrice,
    colorways,
    upcs,
    loading,
    error,
    loadData,
    setTenant,
    setView,
    setTab,
    setProductId
  };
});
