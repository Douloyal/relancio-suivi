import { useState,type FormEvent } from 'react';
import { useSuspenseQuery,useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { toast } from 'sonner';
import { crmQuery,renameWorkspace } from '@/lib/crm.functions';
import { useLanguage } from '@/lib/language';
import { useSession } from '@/lib/session';
import { Shell } from './shell';
import { PageHeading } from './common';
import { Button } from '@/components/ui/button';
export function SettingsPage(){const {data}=useSuspenseQuery(crmQuery());const {t,lang,setLang}=useLanguage();const user=useSession();const qc=useQueryClient();const save=useServerFn(renameWorkspace);const [busy,setBusy]=useState(false);async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const name=String(new FormData(e.currentTarget).get('name')??'').trim();if(!name){toast.error(t.invalid);return;}setBusy(true);try{await save({data:{name}});await qc.invalidateQueries({queryKey:['crm']});toast.success(t.saved);}catch{toast.error(t.error);}finally{setBusy(false);}}return <Shell active="settings" name={data.workspace.name}><PageHeading title={t.settings} subtitle={t.settingsSub}/><div className="settings-body"><section className="settings-section"><h2>{t.workspace}</h2><form className="crm-form" onSubmit={submit}><label>{t.businessName}<input name="name" defaultValue={data.workspace.name} required maxLength={120}/></label><div><Button type="submit" disabled={busy}>{busy?t.loading:t.save}</Button></div></form></section><section className="settings-section"><h2>{t.language}</h2><select aria-label={t.language} value={lang} onChange={e=>setLang(e.target.value==='en'?'en':'fr')}><option value="fr">Français</option><option value="en">English</option></select></section><section className="settings-section"><h2>{t.account}</h2><p>{user?.email}</p></section></div></Shell>;}
