// MM/YY, as card forms ask for it.
export const expiry = card => card?.expMonth && card.expYear ? `${String(card.expMonth).padStart(2, '0')}/${String(card.expYear).slice(-2)}` : '';
