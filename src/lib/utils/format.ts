/** 12000 or "12000.00" -> "12,000₮" (the app-wide price format) */
export function formatPrice(amount: number | string): string {
	return new Intl.NumberFormat('mn-MN', { maximumFractionDigits: 0 }).format(Number(amount)) + '₮';
}
