import { z } from 'zod';
import type { Tables } from '@/integrations/supabase/types';
export type Prospect = Tables<'prospects'>;
export type Quote = Tables<'quotes'>;
export type Interaction = Tables<'interactions'>;
export const statuses = ['new', 'pending', 'follow_up', 'accepted', 'rejected'] as const;
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v => !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0,10) === v);
export const prospectSchema = z.object({
  id: z.uuid().optional(), name: z.string().trim().min(1).max(120), company: z.string().trim().max(120),
  email: z.union([z.email(), z.literal('')]), phone: z.string().trim().max(40),
  status: z.enum(statuses), follow_up: date.nullable(), notes: z.string().trim().max(4000),
});
export const quoteSchema = z.object({ id: z.uuid().optional(), prospect_id: z.uuid(), title: z.string().trim().min(1).max(180), amount: z.number().min(0).max(9999999999), status: z.enum(statuses), sent_at: date });
export const plans = [{ name: 'Starter', price: 29, activeProspects: 50 }, { name: 'Pro', price: 49, activeProspects: 300 }, { name: 'Business', price: 99, activeProspects: null }] as const;
export function localDate(d = new Date()) { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function reminders(prospects: Prospect[]) { return prospects.filter(p => p.follow_up && !['accepted','rejected'].includes(p.status)).sort((a,b) => (a.follow_up ?? '').localeCompare(b.follow_up ?? '')); }
export function metrics(prospects: Prospect[], quotes: Quote[], today: string) {
  const sent = quotes.filter(q => q.status !== 'new');
  const accepted = sent.filter(q => q.status === 'accepted');
  return { total: prospects.length, due: reminders(prospects).filter(p => (p.follow_up ?? '') <= today).length, sent: sent.length, accepted: accepted.length,
    potential: quotes.filter(q => ['pending','follow_up'].includes(q.status)).reduce((s,q) => s+Number(q.amount),0),
    revenue: accepted.reduce((s,q) => s+Number(q.amount),0), conversion: sent.length ? Math.round(accepted.length/sent.length*100) : 0 };
}
export function revenueSeries(quotes: Quote[], now: Date, locale: string) {
  return Array.from({length:6}, (_,i) => { const d = new Date(now.getFullYear(),now.getMonth()-5+i,1); const month=localDate(d).slice(0,7); const rows=quotes.filter(q => q.sent_at.startsWith(month)); return { month: d.toLocaleDateString(locale,{month:'short'}), accepted: rows.filter(q => q.status==='accepted').reduce((s,q)=>s+Number(q.amount),0), pending: rows.filter(q=>['pending','follow_up'].includes(q.status)).reduce((s,q)=>s+Number(q.amount),0) }; });
}
export function head(title: string, description: string) { return { meta: [{ title: `${title} · Relancio` }, {name:'description',content:description}, {property:'og:title',content:`${title} · Relancio`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}] }; }
