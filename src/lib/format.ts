import type { Availability } from '@/types';

export const formatPrice = (p: number | null) => (p == null ? 'Contact for Price' : `₦${p.toLocaleString('en-NG')}`);
export const formatDate = (iso: string) => (iso ? new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
export const availabilityLabel: Record<Availability, string> = { in_stock: 'In stock', out_of_stock: 'Out of stock', on_request: 'Available on request' };
export const intl = (phone: string) => phone.replace(/\D/g, '').replace(/^0/, '234');
export const telLink = (phone: string) => `tel:+${intl(phone)}`;
export const waLink = (phone: string, text = 'Hello Titled Solar, I would like to make an enquiry.') => `https://wa.me/${intl(phone)}?text=${encodeURIComponent(text)}`;
