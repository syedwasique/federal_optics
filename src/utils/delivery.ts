/** Standard delivery charges (set by the client). Added on top of the items total,
 *  so the 50% advance is worked out on items + delivery. */
export type DeliveryZone = 'karachi' | 'pakistan' | 'international';

export const KARACHI_DELIVERY_FEE = 200;
export const PAKISTAN_DELIVERY_FEE = 450;

/** Fee for a zone; null = international, quoted by the sales team on WhatsApp. */
export function deliveryFeeOf(zone: DeliveryZone): number | null {
  if (zone === 'karachi') return KARACHI_DELIVERY_FEE;
  if (zone === 'pakistan') return PAKISTAN_DELIVERY_FEE;
  return null;
}

export function deliveryLabelOf(zone: DeliveryZone): string {
  if (zone === 'karachi') return 'Delivery (Karachi)';
  if (zone === 'pakistan') return 'Delivery (outside Karachi)';
  return 'Delivery (international)';
}

export const INTERNATIONAL_CITY = 'International (USA/UK/Canada)';

/** City names come from the order form's city list. */
export function zoneOfCity(city: string | undefined): DeliveryZone {
  if (!city || city === 'Karachi') return 'karachi';
  if (city === INTERNATIONAL_CITY) return 'international';
  return 'pakistan';
}

/** City to preselect in the order form when the customer picked a zone in the bag. */
export function defaultCityOf(zone: DeliveryZone): string {
  if (zone === 'karachi') return 'Karachi';
  if (zone === 'international') return INTERNATIONAL_CITY;
  return 'Other Pakistan City';
}
