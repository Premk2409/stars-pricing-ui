export type TenantCode = 'MCOM' | 'BCOM';
export type PriceableItemType = 'PRODUCT' | 'COLORWAY' | 'UPC';
export type PricingView = 'DEFAULT' | 'CURRENT' | 'UPCOMING';
export type PricingStatus = 'AVAILABLE' | 'NO_DATA' | 'NOT_APPLICABLE' | 'PENDING' | 'EXPIRED';
export type PriceSource = 'UPC_SPECIFIC' | 'COLORWAY_INHERITED' | 'PRODUCT_INHERITED' | 'BASE_TICKET';

export interface ActivePromotion {
  priceChangeNumber: string;
  eventType: string;
  eventCode?: string;
  eventCodeDesc?: string;
  startTime: string;
  endTime?: string;
  saleValue?: number;
}

export interface PriceDetail {
  tenant: TenantCode;
  itemType: PriceableItemType;
  businessId: number;
  itemName: string;
  parentId?: number;
  rootProductId: number;
  effectivePrice?: number;
  originalTicketPrice?: number;
  suggestedRetailPrice?: number;
  currency: string;
  status: PricingStatus;
  priceSource: PriceSource;
  isOverridden: boolean;
  effectiveStart?: string;
  effectiveEnd?: string;
  activePromotion?: ActivePromotion;
}

export interface UpcPricing {
  upc: number;
  upcName: string;
  colorwayId: number;
  colorwayName: string;
  rootProductId: number;
  effectivePrice?: number;
  ticketPrice?: number;
  currency: string;
  status: PricingStatus;
  priceSource: PriceSource;
  isOverridden: boolean;
  activePromotion?: ActivePromotion;
}

export interface ColorwayPricing {
  colorwayId: number;
  colorwayName: string;
  rootProductId: number;
  effectivePrice?: number;
  ticketPrice?: number;
  currency: string;
  status: PricingStatus;
  priceSource: PriceSource;
  isOverridden: boolean;
  upcCount: number;
  activePromotion?: ActivePromotion;
  upcs: UpcPricing[];
}

export interface ProductPricingSummary {
  tenant: TenantCode;
  productId: number;
  productName: string;
  colorwayCount: number;
  upcCount: number;
  pricingAvailability: {
    product: Record<string, PricingStatus>;
    colorway: Record<string, PricingStatus>;
    upc: Record<string, PricingStatus>;
  };
}
