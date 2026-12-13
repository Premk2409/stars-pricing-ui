import { usePricingStore } from '../stores/pricingStore';
import SourceBadge from '../components/SourceBadge.vue';
const store = usePricingStore();
function formatDate(dateStr) {
    if (!dateStr)
        return 'Permanent / Ongoing';
    return new Date(dateStr).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "product-view-root" },
});
if (__VLS_ctx.store.loading) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "loading-state" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "spinner" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
}
else if (__VLS_ctx.store.productPrice) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "pricing-card" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "card-header" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "level-tag" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "item-title" },
    });
    (__VLS_ctx.store.productPrice.itemName || 'Product #' + __VLS_ctx.store.productPrice.businessId);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "meta-row" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
    (__VLS_ctx.store.productPrice.businessId);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
    (__VLS_ctx.store.productPrice.tenant);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.strong, __VLS_intrinsicElements.strong)({});
    (__VLS_ctx.store.productPrice.currency);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    /** @type {[typeof SourceBadge, ]} */ ;
    // @ts-ignore
    const __VLS_0 = __VLS_asFunctionalComponent(SourceBadge, new SourceBadge({
        source: (__VLS_ctx.store.productPrice.priceSource),
        isOverridden: (__VLS_ctx.store.productPrice.isOverridden),
    }));
    const __VLS_1 = __VLS_0({
        source: (__VLS_ctx.store.productPrice.priceSource),
        isOverridden: (__VLS_ctx.store.productPrice.isOverridden),
    }, ...__VLS_functionalComponentArgsRest(__VLS_0));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "price-display-section" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "price-box" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "price-label" },
    });
    (__VLS_ctx.store.view);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "price-amount" },
    });
    (__VLS_ctx.store.productPrice.effectivePrice?.toFixed(2));
    if (__VLS_ctx.store.productPrice.originalTicketPrice) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "ticket-box" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "ticket-label" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "ticket-amount" },
        });
        (__VLS_ctx.store.productPrice.originalTicketPrice?.toFixed(2));
    }
    if (__VLS_ctx.store.productPrice.activePromotion) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "discount-badge" },
        });
        (__VLS_ctx.store.productPrice.activePromotion.saleValue?.toFixed(2));
    }
    if (__VLS_ctx.store.productPrice.activePromotion) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "promo-details" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.h4, __VLS_intrinsicElements.h4)({
            ...{ class: "promo-heading" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "promo-grid" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "grid-label" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "grid-value font-mono" },
        });
        (__VLS_ctx.store.productPrice.activePromotion.priceChangeNumber);
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "grid-label" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "grid-value" },
        });
        (__VLS_ctx.store.productPrice.activePromotion.eventType);
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "grid-label" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "grid-value" },
        });
        (__VLS_ctx.formatDate(__VLS_ctx.store.productPrice.activePromotion.startTime));
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "grid-label" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "grid-value" },
        });
        (__VLS_ctx.formatDate(__VLS_ctx.store.productPrice.activePromotion.endTime));
    }
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "empty-state" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    (__VLS_ctx.store.productId);
    (__VLS_ctx.store.view);
}
/** @type {__VLS_StyleScopedClasses['product-view-root']} */ ;
/** @type {__VLS_StyleScopedClasses['loading-state']} */ ;
/** @type {__VLS_StyleScopedClasses['spinner']} */ ;
/** @type {__VLS_StyleScopedClasses['pricing-card']} */ ;
/** @type {__VLS_StyleScopedClasses['card-header']} */ ;
/** @type {__VLS_StyleScopedClasses['level-tag']} */ ;
/** @type {__VLS_StyleScopedClasses['item-title']} */ ;
/** @type {__VLS_StyleScopedClasses['meta-row']} */ ;
/** @type {__VLS_StyleScopedClasses['price-display-section']} */ ;
/** @type {__VLS_StyleScopedClasses['price-box']} */ ;
/** @type {__VLS_StyleScopedClasses['price-label']} */ ;
/** @type {__VLS_StyleScopedClasses['price-amount']} */ ;
/** @type {__VLS_StyleScopedClasses['ticket-box']} */ ;
/** @type {__VLS_StyleScopedClasses['ticket-label']} */ ;
/** @type {__VLS_StyleScopedClasses['ticket-amount']} */ ;
/** @type {__VLS_StyleScopedClasses['discount-badge']} */ ;
/** @type {__VLS_StyleScopedClasses['promo-details']} */ ;
/** @type {__VLS_StyleScopedClasses['promo-heading']} */ ;
/** @type {__VLS_StyleScopedClasses['promo-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-label']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-value']} */ ;
/** @type {__VLS_StyleScopedClasses['font-mono']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-label']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-value']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-label']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-value']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-label']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-value']} */ ;
/** @type {__VLS_StyleScopedClasses['empty-state']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            SourceBadge: SourceBadge,
            store: store,
            formatDate: formatDate,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
