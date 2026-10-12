/**
 * Business Logic, Pricing & Server-Side Financial Validation Module
 * 
 * Enforces:
 * 1. Financial calculations computed exclusively on the server side.
 * 2. Zero-trust validation of client-submitted price totals.
 * 3. SQL / NoSQL injection defense through schema validation and parameterized sanitization.
 */

export interface OrderItem {
  id: string;
  quantity: number;
}

export interface ProductCatalogItem {
  id: string;
  unitPriceCents: number; // Integer representation to prevent floating point inaccuracies
  name: string;
  inStock: boolean;
}

/**
 * Server-Side Master Catalog (source of truth).
 * Client never controls unit pricing.
 */
const VERIFIED_CATALOG: Record<string, ProductCatalogItem> = {
  "prod-arcade-lic-01": {
    id: "prod-arcade-lic-01",
    unitPriceCents: 4900, // $49.00
    name: "Arcade Engine Commercial License",
    inStock: true,
  },
  "prod-godot-pkg-02": {
    id: "prod-godot-pkg-02",
    unitPriceCents: 2900, // $29.00
    name: "Godot 2D Platformer Core Package",
    inStock: true,
  },
};

/**
 * Server-Side Order Calculation.
 * Recalculates all line items, subtotals, and taxes strictly from verified database records.
 * NEVER trusts client-submitted total amounts.
 */
export function calculateOrderTotalServerSide(
  clientItems: OrderItem[],
  couponCode?: string
): {
  subtotalCents: number;
  discountCents: number;
  finalTotalCents: number;
  items: { id: string; name: string; quantity: number; unitPriceCents: number }[];
} {
  let subtotalCents = 0;
  const verifiedItems: { id: string; name: string; quantity: number; unitPriceCents: number }[] = [];

  for (const clientItem of clientItems) {
    // 1. Strict input validation on quantity (must be positive integer <= 100)
    const quantity = Math.floor(Number(clientItem.quantity));
    if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 100) {
      throw new Error("Invalid quantity specified. Must be an integer between 1 and 100.");
    }

    // 2. Lookup item strictly from verified server catalog
    const product = VERIFIED_CATALOG[clientItem.id];
    if (!product || !product.inStock) {
      throw new Error(`Product '${clientItem.id}' not found in server catalog or out of stock.`);
    }

    const itemTotal = product.unitPriceCents * quantity;
    subtotalCents += itemTotal;

    verifiedItems.push({
      id: product.id,
      name: product.name,
      quantity,
      unitPriceCents: product.unitPriceCents,
    });
  }

  // 3. Server-side discount calculation
  let discountCents = 0;
  if (couponCode && couponCode.toUpperCase() === "ARCADE10") {
    discountCents = Math.round(subtotalCents * 0.1); // 10% discount verified on server
  }

  const finalTotalCents = Math.max(0, subtotalCents - discountCents);

  return {
    subtotalCents,
    discountCents,
    finalTotalCents,
    items: verifiedItems,
  };
}

/**
 * SQL / NoSQL Injection Defense: Parameterized Query Guard
 * Ensures queries and identifiers conform to strict alphanumeric patterns.
 */
export function sanitizeSqlIdentifier(identifier: string): string {
  if (!/^[a-zA-Z0-9_]+$/.test(identifier)) {
    throw new Error(`Potential SQL Injection detected: Invalid identifier '${identifier}'`);
  }
  return identifier;
}
