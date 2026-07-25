import { useMemo } from 'react';
import { useBundleState } from './hooks/useBundleState';
import AccordionStep from './components/AccordionStep';
import ReviewPanel from './components/ReviewPanel';
import { getActiveLines } from './utils/pricing';

export default function App() {
  const {
    data,
    selections,
    setQty,
    setActiveVariant,
    openStep,
    setOpenStep,
    saveForLater,
  } = useBundleState();

  const productsByCategory = useMemo(() => {
    const map = {};
    for (const category of data.categories) {
      map[category.id] = data.products.filter((p) => p.categoryId === category.id);
    }
    return map;
  }, [data]);

  const totals = useMemo(() => {
    let saleTotal = 0;
    let compareTotal = 0;

    for (const category of data.categories) {
      for (const product of productsByCategory[category.id] || []) {
        const lines = getActiveLines(product, selections[product.id]);
        for (const line of lines) {
          saleTotal += product.price * line.qty;
          compareTotal += (product.compareAtPrice ?? product.price) * line.qty;
        }
      }
    }

    const savings = Math.max(0, compareTotal - saleTotal);

    return { saleTotal, compareTotal, savings };
  }, [data, productsByCategory, selections]);

  const handleQtyChange = (productId, variantId, qty) => setQty(productId, variantId, qty);
  const handleVariantSelect = (productId, variantId) => setActiveVariant(productId, variantId);

  const sortedCategories = [...data.categories].sort((a, b) => a.step - b.step);

  return (
    <div className="min-h-full bg-[#f6f7fb]">
      <div className="max-w-[1720px] mx-auto px-0 sm:px-6 py-8 sm:py-12">
        <h1 className="block lg:hidden text-center px-4 sm:px-0 text-3xl sm:text-4xl font-extrabold text-ink mb-6 sm:mb-8">
          Let's get started!
        </h1>
{/* 360 */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] xl:grid-cols-1 gap-0 lg:gap-6 items-start">
          <div className="bg-white lg:bg-brand-50 rounded-none lg:rounded-3xl px-0 lg:px-4">
            {sortedCategories.map((category, idx) => {
              const isOpen = openStep === category.step;
              const nextCategory = sortedCategories[idx + 1] || null;
              return (
                <AccordionStep
                  key={category.id}
                  category={category}
                  totalSteps={sortedCategories.length}
                  products={productsByCategory[category.id] || []}
                  selections={selections}
                  isOpen={isOpen}
                  onToggle={() => setOpenStep(isOpen ? -1 : category.step)}
                  nextCategory={nextCategory}
                  onGoNext={() => nextCategory && setOpenStep(nextCategory.step)}
                  onQtyChange={handleQtyChange}
                  onVariantSelect={handleVariantSelect}
                />
              );
            })}
          </div>

          <div className="lg:sticky lg:top-6">
            <ReviewPanel
              categories={sortedCategories}
              productsByCategory={productsByCategory}
              selections={selections}
              onQtyChange={handleQtyChange}
              totals={totals}
              extras={data.extras}
              onSave={saveForLater}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
