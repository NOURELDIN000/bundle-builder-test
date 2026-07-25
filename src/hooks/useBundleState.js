import { useCallback, useEffect, useMemo, useState } from 'react';
import data from '../data/products.json';
import { getVariantKey } from '../utils/pricing';

const STORAGE_KEY = 'bundle-builder:v1';

function buildInitialSelections() {
  const selections = {};
  for (const product of data.products) {
    const qtyByVariant = { ...(product.defaultQty || {}) };
    selections[product.id] = {
      activeVariantId: product.defaultVariantId || null,
      qtyByVariant,
    };
  }
  return selections;
}

function loadPersisted() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function useBundleState() {
  const [selections, setSelections] = useState(() => buildInitialSelections());
  const [openStep, setOpenStep] = useState(1);
  const [savedAt, setSavedAt] = useState(() => {
    const persisted = loadPersisted();
    return persisted?.savedAt || null;
  });
  const [restoredFromSave, setRestoredFromSave] = useState(false);

  // On mount: silently restore a previously saved system, if one exists.
  useEffect(() => {
    const persisted = loadPersisted();
    if (persisted?.selections) {
      setSelections((prev) => {
        // Merge onto defaults so newly-added catalog products still show up
        const merged = { ...prev };
        for (const [id, sel] of Object.entries(persisted.selections)) {
          if (merged[id]) {
            merged[id] = {
              activeVariantId: sel.activeVariantId ?? merged[id].activeVariantId,
              qtyByVariant: { ...merged[id].qtyByVariant, ...sel.qtyByVariant },
            };
          }
        }
        return merged;
      });
      if (typeof persisted.openStep === 'number') setOpenStep(persisted.openStep);
      setRestoredFromSave(true);
    }
  
  }, []);

  const productsById = useMemo(() => {
    const map = {};
    for (const p of data.products) map[p.id] = p;
    return map;
  }, []);

  const setQty = useCallback((productId, variantId, qty) => {
    const product = productsById[productId];
    if (!product || product.locked) return;
    const key = getVariantKey(product, variantId);
    const nextQty = Math.max(0, qty);

    setSelections((prev) => {
      const category = data.categories.find((c) => c.id === product.categoryId);
      let next = { ...prev };

      if (category?.singleSelect && nextQty > 0) {
        // radio-style: zero out every other product in this category
        for (const p of data.products) {
          if (p.categoryId === product.categoryId && p.id !== productId) {
            next[p.id] = {
              ...next[p.id],
              qtyByVariant: Object.fromEntries(
                Object.keys(next[p.id]?.qtyByVariant || {}).map((k) => [k, 0])
              ),
            };
          }
        }
      }

      next[productId] = {
        ...next[productId],
        qtyByVariant: { ...next[productId]?.qtyByVariant, [key]: nextQty },
      };
      return next;
    });
  }, [productsById]);

  const setActiveVariant = useCallback((productId, variantId) => {
    setSelections((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        activeVariantId: variantId,
      },
    }));
  }, []);

  const saveForLater = useCallback(() => {
    const timestamp = new Date().toISOString();
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ selections, openStep, savedAt: timestamp })
      );
      setSavedAt(timestamp);
      return true;
    } catch {
      return false;
    }
  }, [selections, openStep]);

  const clearSaved = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* noop */
    }
    setSavedAt(null);
    setSelections(buildInitialSelections());
  }, []);

  return {
    data,
    productsById,
    selections,
    setQty,
    setActiveVariant,
    openStep,
    setOpenStep,
    saveForLater,
    savedAt,
    restoredFromSave,
    clearSaved,
  };
}
