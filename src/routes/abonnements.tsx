import {createFileRoute,Link} from '@tanstack/react-router';
import {Check,ArrowRight} from 'lucide-react';
import {plans,head} from '@/lib/crm';
import {useLanguage} from '@/lib/language';
import {Button} from '@/components/ui/button';
import {PublicHeader} from '@/components/relancio/public-header';
export const Route=createFileRoute('/abonnements')({head:()=>head('Abonnements','Découvrez les futurs abonnements Starter, Pro et Business de Relancio. Aucun paiement activé.'),component:Plans});
function Plans(){const {t,lang}=useLanguage();const features=[t.starterFeatures,t.proFeatures,t.businessFeatures];return <><PublicHeader/><main className="pricing-page"><div className="pricing-heading"><div className="eyebrow">RELANCIO</div><h1>{lang==='fr'?'Une offre pour chaque ambition.':'A plan for every ambition.'}</h1><p>{t.futurePlans}</p></div><div className="pricing-grid">{plans.map((p,i)=><article className={`pricing-card ${i===1?'featured':''}`} key={p.name}><span className="plan-future">{t.future}</span><h2>{p.name}</h2><div className="plan-price">{p.price} € <span>{t.monthly}</span></div><ul>{features[i]?.split('|').map(f=><li key={f}><Check size={16}/>{f}</li>)}</ul></article>)}</div><div className="flex justify-center py-10"><Button asChild><Link to="/auth">{t.start}<ArrowRight/></Link></Button></div></main></>;}
