import type { Product, ProductCategory } from './products';
import { getProductById } from './products';

/** Small add-ons suggested with a product, best match first (ids from the accessories catalogue). */
const SUGGESTED_BY_CATEGORY: Partial<Record<ProductCategory, string[]>> = {
  sunglasses: ['ac-sg-box', 'ac-cln-120', 'ac-gl-rope', 'ac-gl-hook'],
  eyeglasses: ['ac-cln-120', 'ac-gl-hook', 'ac-gl-rope'],
  'tint-eyeglasses': ['ac-cln-120', 'ac-gl-hook', 'ac-gl-rope'],
  'clear-contacts': ['ac-cry-kit', 'ac-cry-150', 'ac-ult-120', 'ac-slt-120'],
  'color-contacts': ['ac-cry-kit', 'ac-cry-150', 'ac-ult-120', 'ac-slt-120']
};

/** Accessories to suggest for these products, skipping any already chosen (e.g. in the bag). */
export function suggestedAccessoriesFor(products: Product[], excludeIds: string[] = [], limit = 4): Product[] {
  const skip = new Set([...excludeIds, ...products.map(p => p.id)]);
  const ids: string[] = [];
  // take the first suggestion of each product, then the second, … so a mixed bag gets a mix
  const lists = products.map(p => SUGGESTED_BY_CATEGORY[p.category] ?? []);
  const longest = Math.max(0, ...lists.map(l => l.length));
  for (let i = 0; i < longest; i++) {
    for (const list of lists) {
      const id = list[i];
      if (id && !skip.has(id) && !ids.includes(id)) ids.push(id);
    }
  }
  return ids
    .map(id => getProductById(id))
    .filter((p): p is Product => !!p && p.inStock)
    .slice(0, limit);
}

/** Heading that fits what the customer is buying. */
export function suggestionTitleFor(category: ProductCategory | undefined): string {
  if (category === 'sunglasses') return 'Add with your sunglasses';
  if (category === 'eyeglasses' || category === 'tint-eyeglasses') return 'Add with your glasses';
  if (category === 'clear-contacts' || category === 'color-contacts') return 'Lens care to go with it';
  return 'Complete your order';
}
