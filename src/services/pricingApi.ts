import axios from 'axios';
import type { 
  TenantCode, 
  PricingView, 
  ProductPricingSummary, 
  PriceDetail, 
  ColorwayPricing, 
  UpcPricing 
} from '../types/pricing';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const pricingApi = {
  async getProductSummary(tenant: TenantCode, productId: number): Promise<ProductPricingSummary> {
    const res = await client.get<ProductPricingSummary>(`/tenants/${tenant}/products/${productId}/summary`);
    return res.data;
  },

  async getProductPricing(tenant: TenantCode, productId: number, view: PricingView): Promise<PriceDetail> {
    const res = await client.get<PriceDetail>(`/tenants/${tenant}/products/${productId}?view=${view}`);
    return res.data;
  },

  async getColorwaysPricing(tenant: TenantCode, productId: number, view: PricingView): Promise<ColorwayPricing[]> {
    const res = await client.get<ColorwayPricing[]>(`/tenants/${tenant}/products/${productId}/colorways?view=${view}`);
    return res.data;
  },

  async getUpcsPricing(tenant: TenantCode, productId: number, view: PricingView): Promise<UpcPricing[]> {
    const res = await client.get<UpcPricing[]>(`/tenants/${tenant}/products/${productId}/upcs?view=${view}`);
    return res.data;
  },

  async resolveBatch(tenant: TenantCode, upcList: number[]): Promise<{ tenant: string; resolvedCount: number; items: PriceDetail[] }> {
    const res = await client.post(`/tenants/${tenant}/prices/resolve-batch`, { upcList });
    return res.data;
  },

  async getIngestionStatus(): Promise<any> {
    const res = await client.get('/admin/ingestion/status');
    return res.data;
  },

  async triggerIngestion(type: string = 'INCREMENTAL', limit: number = 500): Promise<any> {
    const res = await client.post(`/admin/ingestion/trigger?type=${type}&limit=${limit}`);
    return res.data;
  }
};
