export function formatMoney(n) {
  if (n === 0) return '$0.00';
  return `$${n.toFixed(2)}`;
}

export function formatPriceOrFree(n) {
  return n === 0 ? 'FREE' : formatMoney(n);
}

export function formatMoneyShort(n) {
  // Drops trailing .00 style is not used in this design, keep 2 decimals always
  return formatMoney(n);
}

/**
 * A product "line" is one variant (or the base, for variant-less products)
 * with qty > 0. This is the unit the review panel renders.
 */
export function getVariantKey(product, variantId) {
  return variantId || 'base';
}

export function getQtyForVariant(selection, key) {
  if (!selection) return 0;
  return selection.qtyByVariant?.[key] ?? 0;
}

export function getActiveQty(product, selection) {
  const key = getVariantKey(product, selection?.activeVariantId);
  return getQtyForVariant(selection, key);
}

/**
 * Returns [{ variantId, key, qty }] for every variant/base with qty > 0
 */
export function getActiveLines(product, selection) {
  if (!selection) return [];
  const entries = Object.entries(selection.qtyByVariant || {});
  return entries
    .filter(([, qty]) => qty > 0)
    .map(([key, qty]) => ({
      key,
      variantId: key === 'base' ? null : key,
      qty,
    }));
}

export function distinctSelectedCount(products, selections) {
  return products.filter((p) => {
    const sel = selections[p.id];
    if (!sel) return false;
    return Object.values(sel.qtyByVariant || {}).some((q) => q > 0);
  }).length;
}
