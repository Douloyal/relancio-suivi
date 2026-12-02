import { Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/language';
export function Status({value}:{value:string}) {const {t}=useLanguage();const label=value==='accepted'?t.acceptedStatus:value==='new'?t.new:value==='pending'?t.pending:value==='follow_up'?t.follow_up:t.rejected;return <span className={`status-badge status-${value}`}><span/>{label}</span>;}
export function Avatar({name,index=0}:{name:string;index?:number}) { return <span className={`contact-avatar avatar-${index%5}`}>{name.split(' ').map(n=>n.slice(0,1)).slice(0,2).join('').toUpperCase()}</span>; }
export function Empty({title,subtitle,onAdd,label}:{title:string;subtitle?:string;onAdd?:()=>void;label?:string}) {return <div className="empty-state"><span><Users size={26}/></span><h3>{title}</h3>{subtitle&&<p>{subtitle}</p>}{onAdd&&<Button onClick={onAdd}>{label}<ArrowRight size={16}/></Button>}</div>;}
export function PageHeading({title,subtitle,children}:{title:string;subtitle:string;children?:React.ReactNode}) {return <div className="page-heading"><div><div className="eyebrow">RELANCIO / CRM</div><h1>{title}</h1><p>{subtitle}</p></div><div className="heading-actions">{children}</div></div>;}
