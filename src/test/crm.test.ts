import {describe,it,expect} from 'vitest';
import {plans,metrics,reminders,prospectSchema,quoteSchema} from '@/lib/crm';
import {demoData} from '@/lib/demo';
describe('subscription catalog',()=>{
 it('Starter costs €29 and includes 50 active prospects',()=>expect(plans[0]).toEqual({name:'Starter',price:29,activeProspects:50}));
 it('Pro costs €49 and includes 300 active prospects',()=>expect(plans[1]).toEqual({name:'Pro',price:49,activeProspects:300}));
 it('Business costs €99 per month',()=>expect(plans[2]?.price).toBe(99));
});
describe('CRM rules',()=>{
 const data=demoData(new Date(2026,11,2));
 it('supports all five requested statuses',()=>{for(const status of ['new','pending','follow_up','accepted','rejected']) expect(prospectSchema.safeParse({...data.prospects[0],id:undefined,status}).success).toBe(true); expect(prospectSchema.safeParse({...data.prospects[0],id:undefined,status:'other'}).success).toBe(false);});
 it('excludes closed prospects from reminders',()=>expect(reminders(data.prospects.map(p=>({...p,status:'accepted'})))).toHaveLength(0));
 it('calculates conversion from sent quotes, not drafts',()=>{const base=data.quotes[0]; if(!base) throw new Error('Missing fixture'); const stats=metrics([], [{...base,status:'new'},{...base,status:'accepted',amount:200},{...base,status:'pending',amount:300}], '2026-12-02'); expect(stats.conversion).toBe(50); expect(stats.potential).toBe(300); expect(stats.revenue).toBe(200);});
 it('counts due reminders using stored dates',()=>expect(metrics(data.prospects,[], '2026-12-02').due).toBe(2));
 it('rejects negative quote amounts and impossible dates',()=>{const base=data.quotes[0]; expect(quoteSchema.safeParse({...base,id:undefined,prospect_id:'11111111-1111-4111-8111-111111111111',amount:-1}).success).toBe(false); expect(prospectSchema.safeParse({...data.prospects[0],id:undefined,follow_up:'2026-02-30'}).success).toBe(false);});
});
