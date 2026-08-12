const PALETTE = [
    '#4338CA', // indigo
    '#B45309', // amber
    '#BE123C', // rose
    '#15803D', // emerald
    '#0369A1', // sky
    '#7C3AED', // violet
    '#C2410C', // orange
    '#0F766E', // teal
];

export function getCategoryColor(categoryId) {
    if (!categoryId) return PALETTE[0];
    return PALETTE[categoryId % PALETTE.length];
}