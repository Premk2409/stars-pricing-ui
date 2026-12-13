import { usePricingStore } from '../stores/pricingStore';
const store = usePricingStore();
const views = [
    { id: 'DEFAULT', label: 'Default', description: 'Baseline Ticket Price' },
    { id: 'CURRENT', label: 'Current', description: 'Effective Today' },
    { id: 'UPCOMING', label: 'Upcoming', description: 'Scheduled Future Promos' }
];
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['segment-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['segment-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['segment-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['segment-title']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "view-selector-container" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "segmented-control" },
    role: "tablist",
});
for (const [v] of __VLS_getVForSourceType((__VLS_ctx.views))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
        ...{ onClick: (...[$event]) => {
                __VLS_ctx.store.setView(v.id);
            } },
        key: (v.id),
        role: "tab",
        'aria-selected': (__VLS_ctx.store.view === v.id),
        ...{ class: (['segment-btn', { active: __VLS_ctx.store.view === v.id }]) },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "segment-title" },
    });
    (v.label);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "segment-desc" },
    });
    (v.description);
}
/** @type {__VLS_StyleScopedClasses['view-selector-container']} */ ;
/** @type {__VLS_StyleScopedClasses['segmented-control']} */ ;
/** @type {__VLS_StyleScopedClasses['active']} */ ;
/** @type {__VLS_StyleScopedClasses['segment-btn']} */ ;
/** @type {__VLS_StyleScopedClasses['segment-title']} */ ;
/** @type {__VLS_StyleScopedClasses['segment-desc']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            store: store,
            views: views,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
