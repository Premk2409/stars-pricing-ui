import { computed } from 'vue';
const props = defineProps();
const badgeConfig = computed(() => {
    switch (props.source) {
        case 'UPC_SPECIFIC':
            return {
                label: 'Direct UPC Override',
                class: 'bg-emerald-100 text-emerald-800 border-emerald-300'
            };
        case 'COLORWAY_INHERITED':
            return {
                label: props.isOverridden ? 'Colorway Override' : 'Inherited from Colorway',
                class: 'bg-blue-100 text-blue-800 border-blue-300'
            };
        case 'PRODUCT_INHERITED':
            return {
                label: 'Inherited from Product',
                class: 'bg-purple-100 text-purple-800 border-purple-300'
            };
        case 'BASE_TICKET':
        default:
            return {
                label: 'Base Ticket Price',
                class: 'bg-gray-100 text-gray-700 border-gray-300'
            };
    }
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: (['source-badge', __VLS_ctx.badgeConfig.class]) },
    title: (__VLS_ctx.badgeConfig.label),
});
(__VLS_ctx.badgeConfig.label);
/** @type {__VLS_StyleScopedClasses['source-badge']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            badgeConfig: badgeConfig,
        };
    },
    __typeProps: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
});
; /* PartiallyEnd: #4569/main.vue */
