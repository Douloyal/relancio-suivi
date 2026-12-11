import type { CrmData } from './crm.functions';
import { localDate } from './crm';
export function demoData(now=new Date()):CrmData {
  const names=[['Sophie Martin','Studio Bloom'],['Thomas Dubois','Nexora'],['Julie Bernard','Atelier & Co'],['Lucas Moreau','Vertigo Digital'],['Emma Petit','Maison Céleste'],['Antoine Laurent','Nova Consulting'],['Camille Robert','Lumière Studio'],['Hugo Simon','Forma Design']];
  const prospects=names.map(([name,company],i)=>({id:`demo-${i}`,workspace_id:'demo',name:name??'',company:company??'',email:'',phone:'',notes:'',created_at:new Date(now.getFullYear(),now.getMonth(),Math.max(1,now.getDate()-i)).toISOString(),status:['follow_up','pending','follow_up','accepted','new','pending','accepted','rejected'][i]??'new',follow_up:i<3?localDate(new Date(now.getFullYear(),now.getMonth(),now.getDate()+i-1)):null}));
  const quotes=Array.from({length:24},(_,i)=>({id:`quote-${i}`,workspace_id:'demo',prospect_id:`demo-${i%8}`,title:['Création de site web','Identité de marque','Accompagnement commercial'][i%3]??'Devis',amount:[2400,3800,1500,5200,1800,3200][i%6]??0,status:i%3===0?'accepted':i%5===0?'rejected':'pending',sent_at:localDate(new Date(now.getFullYear(),now.getMonth()-5+Math.floor(i/4),4+i%4*5)),created_at:now.toISOString()}));
  return {workspace:{id:'demo',name:'Mon entreprise'},prospects:prospects.map(p=>({...p,ai_priority:null,ai_priority_reason:null})),quotes,interactions:[]};
}
