import { createServerFn } from '@tanstack/react-start';
import { queryOptions } from '@tanstack/react-query';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { prospectSchema, quoteSchema } from './crm';
export const getCrm = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).handler(async ({context}) => {
  const {supabase}=context;
  const {data:wid,error} = await supabase.rpc('ensure_workspace');
  if(error || !wid) throw new Error('Impossible de charger votre espace.');
  async function rows<T>(read:(from:number)=>PromiseLike<{data:T[]|null;error:unknown}>) {
    const all: T[]=[];
    for(let from=0;;from+=1000) {
      const result=await read(from);
      if(result.error) throw new Error('Impossible de charger les données.');
      const batch=result.data??[]; all.push(...batch); if(batch.length<1000) break;
    }
    return all;
  }
  const [prospects,quotes,interactions,workspace]=await Promise.all([rows(from=>supabase.from('prospects').select('*').eq('workspace_id',wid).order('created_at',{ascending:false}).order('id').range(from,from+999)),rows(from=>supabase.from('quotes').select('*').eq('workspace_id',wid).order('created_at',{ascending:false}).order('id').range(from,from+999)),rows(from=>supabase.from('interactions').select('*').eq('workspace_id',wid).order('created_at',{ascending:false}).order('id').range(from,from+999)),supabase.from('workspaces').select('id,name').eq('id',wid).single()]);
  if(workspace.error) throw new Error('Espace indisponible.');
  return {workspace:workspace.data,prospects,quotes,interactions};
});
export type CrmData = Awaited<ReturnType<typeof getCrm>>;
export const crmQuery = () => queryOptions({queryKey:['crm'],queryFn:()=>getCrm(),staleTime:30_000});
export const saveProspect = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(prospectSchema).handler(async ({data,context})=>{
  const {data:wid,error}=await context.supabase.rpc('ensure_workspace'); if(error || !wid) throw new Error('Espace indisponible.');
  const {id,...values}=data;
  const result=id ? await context.supabase.from('prospects').update(values).eq('id',id).eq('workspace_id',wid).select('id').single() : await context.supabase.from('prospects').insert({...values,workspace_id:wid}).select('id').single();
  if(result.error) throw new Error('Enregistrement impossible.'); return result.data;
});
export const saveQuote = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(quoteSchema).handler(async ({data,context})=>{
  const {data:wid,error}=await context.supabase.rpc('ensure_workspace'); if(error || !wid) throw new Error('Espace indisponible.');
  const {id,...values}=data;
  const result=id ? await context.supabase.from('quotes').update(values).eq('id',id).eq('workspace_id',wid).select('id').single() : await context.supabase.from('quotes').insert({...values,workspace_id:wid}).select('id').single();
  if(result.error) throw new Error('Enregistrement impossible.'); return result.data;
});
export const deleteRecord = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({table:z.enum(['prospects','quotes']),id:z.uuid()})).handler(async ({data,context})=>{
  const result=await context.supabase.from(data.table).delete().eq('id',data.id).select('id').single(); if(result.error) throw new Error('Suppression impossible.'); return {ok:true};
});
export const addNote = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({prospect_id:z.uuid(),content:z.string().trim().min(1).max(4000)})).handler(async ({data,context})=>{
  const {data:wid,error}=await context.supabase.rpc('ensure_workspace'); if(error || !wid) throw new Error('Espace indisponible.');
  const result=await context.supabase.from('interactions').insert({...data,workspace_id:wid,kind:'note'}); if(result.error) throw new Error('Enregistrement impossible.'); return {ok:true};
});
export const renameWorkspace = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({name:z.string().trim().min(1).max(120)})).handler(async ({data,context})=>{
  const result=await context.supabase.from('workspaces').update(data).eq('owner_id',context.userId).select('id').single(); if(result.error) throw new Error('Enregistrement impossible.'); return {ok:true};
});
