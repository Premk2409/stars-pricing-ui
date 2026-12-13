import { defineStore } from 'pinia';
import { ref } from 'vue';
import { pricingApi } from '../services/pricingApi';
export const usePricingStore = defineStore('pricing', () => {
    const tenant = ref('MCOM');
    const productId = ref(10001);
    const view = ref('CURRENT');
    const activeTab = ref('PRODUCT');
    const summary = ref(null);
    const productPrice = ref(null);
    const colorways = ref([]);
    const upcs = ref([]);
    const loading = ref(false);
    const error = ref(null);
    async function loadData() {
        loading.value = true;
        error.value = null;
        try {
            // 1. Fetch Summary
            summary.value = await pricingApi.getProductSummary(tenant.value, productId.value);
            // 2. Fetch specific tab data
            if (activeTab.value === 'PRODUCT') {
                productPrice.value = await pricingApi.getProductPricing(tenant.value, productId.value, view.value);
            }
            else if (activeTab.value === 'COLORWAY') {
                colorways.value = await pricingApi.getColorwaysPricing(tenant.value, productId.value, view.value);
            }
            else if (activeTab.value === 'UPC') {
                upcs.value = await pricingApi.getUpcsPricing(tenant.value, productId.value, view.value);
            }
        }
        catch (err) {
            console.error('Failed to load pricing data', err);
            error.value = err.response?.data?.message || err.message || 'Failed to connect to Pricing API';
        }
        finally {
            loading.value = false;
        }
    }
    function setTenant(newTenant) {
        tenant.value = newTenant;
        productId.value = newTenant === 'MCOM' ? 10001 : 20001;
        loadData();
    }
    function setView(newView) {
        view.value = newView;
        loadData();
    }
    function setTab(newTab) {
        activeTab.value = newTab;
        loadData();
    }
    function setProductId(id) {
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
