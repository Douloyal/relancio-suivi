import {Link} from '@tanstack/react-router';
import {Globe,ArrowUpRight} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Brand} from './shell';
import {useLanguage} from '@/lib/language';
import {useSession} from '@/lib/session';
export function PublicHeader(){const {t,lang,setLang}=useLanguage();const user=useSession();return <header className="public-header"><Brand/><nav><Link to="/abonnements" className="public-plan-link">{t.plans}</Link><Button size="icon" variant="ghost" title={t.language} onClick={()=>setLang(lang==='fr'?'en':'fr')}><Globe/></Button><Button variant="outline" asChild><Link to={user?'/dashboard':'/auth'}>{user?t.dashboard:t.signin}<ArrowUpRight/></Link></Button></nav></header>;}
