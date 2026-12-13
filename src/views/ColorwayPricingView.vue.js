import { ref } from 'vue';
import { usePricingStore } from '../stores/pricingStore';
import SourceBadge from '../components/SourceBadge.vue';
const store = usePricingStore();
const expandedRows = ref(new Set());
function toggleRow(colorwayId) {
    if (expandedRows.value.has(colorwayId)) {
        expandedRows.value.delete(colorwayId);
    }
    else {
        expandedRows.value.add(colorwayId);
    }
}
function isExpanded(colorwayId) {
    return expandedRows.value.has(colorwayId);
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['pricing-table']} */ ;
/** @type {__VLS_StyleScopedClasses['pricing-table']} */ ;
/** @type {__VLS_StyleScopedClasses['colorway-row']} */ ;
/** @type {__VLS_StyleScopedClasses['expand-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['upc-count-pill']} */ ;
/** @type {__VLS_StyleScopedClasses['nested-upc-table']} */ ;
/** @type {__VLS_StyleScopedClasses['nested-upc-table']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "colorway-view-root" },
});
if (__VLS_ctx.store.loading) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "loading-state" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
}
else if (__VLS_ctx.store.colorways.length > 0) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "table-container" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.table, __VLS_intrinsicElements.table)({
        ...{ class: "pricing-table" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.thead, __VLS_intrinsicElements.thead)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({
        ...{ style: {} },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.tbody, __VLS_intrinsicElements.tbody)({});
    for (const [cw] of __VLS_getVForSourceType((__VLS_ctx.store.colorways))) {
        (cw.colorwayId);
        __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({
            ...{ class: (['colorway-row', { expanded: __VLS_ctx.isExpanded(cw.colorwayId) }]) },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            ...{ class: "toggle-cell" },
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
            ...{ onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.store.loading))
                        return;
                    if (!(__VLS_ctx.store.colorways.length > 0))
                        return;
                    __VLS_ctx.toggleRow(cw.colorwayId);
                } },
            ...{ class: "expand-btn" },
            'aria-label': (__VLS_ctx.isExpanded(cw.colorwayId) ? 'Collapse UPCs' : 'Expand UPCs'),
        });
        (__VLS_ctx.isExpanded(cw.colorwayId) ? '▼' : '▶');
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            ...{ class: "font-mono font-bold" },
        });
        (cw.colorwayId);
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            ...{ class: "font-medium text-gray-900" },
        });
        (cw.colorwayName);
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            ...{ class: "price-cell font-bold text-gray-900" },
        });
        (cw.effectivePrice?.toFixed(2));
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            ...{ class: "ticket-cell text-gray-500" },
        });
        (cw.ticketPrice?.toFixed(2));
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
        /** @type {[typeof SourceBadge, ]} */ ;
        // @ts-ignore
        const __VLS_0 = __VLS_asFunctionalComponent(SourceBadge, new SourceBadge({
            source: (cw.priceSource),
            isOverridden: (cw.isOverridden),
        }));
        const __VLS_1 = __VLS_0({
            source: (cw.priceSource),
            isOverridden: (cw.isOverridden),
        }, ...__VLS_functionalComponentArgsRest(__VLS_0));
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.store.loading))
                        return;
                    if (!(__VLS_ctx.store.colorways.length > 0))
                        return;
                    __VLS_ctx.toggleRow(cw.colorwayId);
                } },
            ...{ class: "upc-count-pill" },
        });
        (cw.upcCount);
        if (__VLS_ctx.isExpanded(cw.colorwayId)) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({
                ...{ class: "accordion-panel-row" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
                colspan: "7",
                ...{ class: "accordion-panel-cell" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
                ...{ class: "nested-upc-wrapper" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.h4, __VLS_intrinsicElements.h4)({
                ...{ class: "nested-title" },
            });
            (cw.colorwayName);
            __VLS_asFunctionalElement(__VLS_intrinsicElements.table, __VLS_intrinsicElements.table)({
                ...{ class: "nested-upc-table" },
            });
            __VLS_asFunctionalElement(__VLS_intrinsicElements.thead, __VLS_intrinsicElements.thead)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
            __VLS_asFunctionalElement(__VLS_intrinsicElements.tbody, __VLS_intrinsicElements.tbody)({});
            for (const [upc] of __VLS_getVForSourceType((cw.upcs))) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({
                    key: (upc.upc),
                });
                __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
                    ...{ class: "font-mono text-gray-700" },
                });
                (upc.upc);
                __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
                    ...{ class: "font-medium" },
                });
                (upc.upcName);
                __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
                    ...{ class: "font-bold text-emerald-700" },
                });
                (upc.effectivePrice?.toFixed(2));
                __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
                    ...{ class: "text-gray-400 line-through" },
                });
                (upc.ticketPrice?.toFixed(2));
                __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
                /** @type {[typeof SourceBadge, ]} */ ;
                // @ts-ignore
                const __VLS_3 = __VLS_asFunctionalComponent(SourceBadge, new SourceBadge({
                    source: (upc.priceSource),
                    isOverridden: (upc.isOverridden),
                }));
                const __VLS_4 = __VLS_3({
                    source: (upc.priceSource),
                    isOverridden: (upc.isOverridden),
                }, ...__VLS_functionalComponentArgsRest(__VLS_3));
            }
        }
    }
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "empty-state" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    (__VLS_ctx.store.productId);
}
/** @type {__VLS_StyleScopedClasses['colorway-view-root']} */ ;
/** @type {__VLS_StyleScopedClasses['loading-state']} */ ;
/** @type {__VLS_StyleScopedClasses['table-container']} */ ;
/** @type {__VLS_StyleScopedClasses['pricing-table']} */ ;
/** @type {__VLS_StyleScopedClasses['expanded']} */ ;
/** @type {__VLS_StyleScopedClasses['colorway-row']} */ ;
/** @type {__VLS_StyleScopedClasses['toggle-cell']} */ ;
/** @type {__VLS_StyleScopedClasses['expand-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['font-mono']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-900']} */ ;
/** @type {__VLS_StyleScopedClasses['price-cell']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-900']} */ ;
/** @type {__VLS_StyleScopedClasses['ticket-cell']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-500']} */ ;
/** @type {__VLS_StyleScopedClasses['upc-count-pill']} */ ;
/** @type {__VLS_StyleScopedClasses['accordion-panel-row']} */ ;
/** @type {__VLS_StyleScopedClasses['accordion-panel-cell']} */ ;
/** @type {__VLS_StyleScopedClasses['nested-upc-wrapper']} */ ;
/** @type {__VLS_StyleScopedClasses['nested-title']} */ ;
/** @type {__VLS_StyleScopedClasses['nested-upc-table']} */ ;
/** @type {__VLS_StyleScopedClasses['font-mono']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-700']} */ ;
/** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
/** @type {__VLS_StyleScopedClasses['font-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-emerald-700']} */ ;
/** @type {__VLS_StyleScopedClasses['text-gray-400']} */ ;
/** @type {__VLS_StyleScopedClasses['line-through']} */ ;
/** @type {__VLS_StyleScopedClasses['empty-state']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            SourceBadge: SourceBadge,
            store: store,
            toggleRow: toggleRow,
            isExpanded: isExpanded,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
