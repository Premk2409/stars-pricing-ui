import axios from 'axios';
const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api/v1',
    headers: {
        'Content-Type': 'application/json'
    }
});
export const pricingApi = {
    async getProductSummary(tenant, productId) {
        const res = await client.get(`/tenants/${tenant}/products/${productId}/summary`);
        return res.data;
    },
    async getProductPricing(tenant, productId, view) {
        const res = await client.get(`/tenants/${tenant}/products/${productId}?view=${view}`);
        return res.data;
    },
    async getColorwaysPricing(tenant, productId, view) {
        const res = await client.get(`/tenants/${tenant}/products/${productId}/colorways?view=${view}`);
        return res.data;
    },
    async getUpcsPricing(tenant, productId, view) {
        const res = await client.get(`/tenants/${tenant}/products/${productId}/upcs?view=${view}`);
        return res.data;
    },
    async resolveBatch(tenant, upcList) {
        const res = await client.post(`/tenants/${tenant}/prices/resolve-batch`, { upcList });
        return res.data;
    },
    async getIngestionStatus() {
        const res = await client.get('/admin/ingestion/status');
        return res.data;
    },
    async triggerIngestion(type = 'INCREMENTAL', limit = 500) {
        const res = await client.post(`/admin/ingestion/trigger?type=${type}&limit=${limit}`);
        return res.data;
    }
};
