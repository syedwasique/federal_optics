import React from 'react';
import { Plus, Check, Sparkles } from 'lucide-react';
import type { Product } from '../data/products';
import { sizedImage } from '../utils/img';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';

/* Small add-ons (cleaner, case, cord, lens solution…) suggested with what the customer is buying.
   Shown on the product page and inside the bag. One tap adds the item to the bag. */
export const AccessorySuggestions: React.FC<{
  items: Product[];
  title: string;
  /** Called before opening an accessory's page (e.g. to close the bag). */
  onOpenProduct?: () => void;
  className?: string;
}> = ({ items, title, onOpenProduct, className = '' }) => {
  const { cart, addToCart } = useCart();
  const { openProduct } = useNavigation();
  if (items.length === 0) return null;

  const open = (p: Product) => {
    onOpenProduct?.();
    openProduct(p.id);
  };

  return (
    <div className={`rounded-xl border border-[#E8E3D8] bg-white p-3 ${className}`}>
      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-900 mb-2">
        <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" /> {title}
      </p>
      <ul className="divide-y divide-[#F0EBE2]">
        {items.map(p => {
          const inBag = cart.some(i => i.product.id === p.id);
          return (
            <li key={p.id} className="flex items-center gap-3 py-2 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => open(p)}
                className="shrink-0 cursor-pointer"
                aria-label={`View ${p.name}`}
              >
                <img
                  src={sizedImage(p.images[0], 48)}
                  alt=""
                  loading="lazy"
                  className="w-12 h-12 rounded-lg object-contain p-0.5 border border-[#E8E3D8] bg-white"
                />
              </button>
              <div className="min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => open(p)}
                  className="block text-left text-xs font-medium text-stone-900 leading-snug line-clamp-2 hover:underline cursor-pointer"
                >
                  {p.name}
                </button>
                <span className="text-xs font-bold text-stone-900 tabular-nums lining-nums">
                  Rs. {p.price.toLocaleString()}
                </span>
              </div>
              <button
                type="button"
                onClick={() => addToCart(p, p.availableColors[0]?.name || 'Standard')}
                aria-label={inBag ? `Add another ${p.name}` : `Add ${p.name} to bag`}
                className={`shrink-0 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                  inBag
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-[#121316] text-white hover:bg-stone-800'
                }`}
              >
                {inBag ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                {inBag ? 'Added' : 'Add'}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
