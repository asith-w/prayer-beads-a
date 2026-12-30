export function formatLKR(amount) {
  return 'LKR ' + amount.toLocaleString('en-LK');
}

export function buildSingleOrderMessage(product, size, qty, total, deliveryZone = null) {
  const deliveryLine = deliveryZone
    ? `\n• Delivery: ${deliveryZone.label} (${formatLKR(deliveryZone.fee)}, ${deliveryZone.eta})\n• Estimated Total (incl. delivery): ${formatLKR(total + deliveryZone.fee)}`
    : `\n• Subtotal: ${formatLKR(total)}\n• Delivery: Colombo LKR 350 (1–2 days) / Islandwide LKR 450 (2–4 days)`;

  return `Ayubowan Prayer Beads Sri Lanka,
I would like to order:

• ${product.name} (${size})
• Quantity: ${qty}${deliveryLine}

Payment Preference: Cash on Delivery / Bank Transfer
Please confirm availability and delivery timeline.`;
}

export function buildCartOrderMessage(cart, deliveryZone = null) {
  let subtotal = 0;
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const lines = cart
    .map((item) => {
      const lineTotal = item.unitPrice * item.qty;
      subtotal += lineTotal;
      return `• ${item.name} (${item.size}) × ${item.qty} — ${formatLKR(lineTotal)}`;
    })
    .join('\n');

  const deliveryBlock = deliveryZone
    ? `Subtotal (${totalCount} ${totalCount === 1 ? 'mala' : 'malas'}): ${formatLKR(subtotal)}\nDelivery (${deliveryZone.label} · ${deliveryZone.eta}): ${formatLKR(deliveryZone.fee)}\nEstimated Total: ${formatLKR(subtotal + deliveryZone.fee)}`
    : `Subtotal (${totalCount} ${totalCount === 1 ? 'mala' : 'malas'}): ${formatLKR(subtotal)}\nDelivery: Colombo LKR 350 (1–2 days) / Islandwide LKR 450 (2–4 days)`;

  return `Ayubowan Prayer Beads Sri Lanka,
I would like to place the following combined order:

${lines}

${deliveryBlock}
Payment Preference: Cash on Delivery / Bank Transfer
Please confirm availability and delivery details.`;
}

export function buildBulkQuoteMessage(qtyTier, size, note) {
  return `Ayubowan Prayer Beads Sri Lanka,
I would like to request a Bulk / Temple Quote:

• Quantity Tier: ${qtyTier}
• Bead Size: ${size}
• Notes: ${note || 'Not specified'}

Please share wholesale pricing and lead time.`;
}
