import {createFileRoute} from '@tanstack/react-router';
import {useSuspenseQuery} from '@tanstack/react-query';
import {crmQuery} from '@/lib/crm.functions';
import {head} from '@/lib/crm';
import {Dashboard} from '@/components/relancio/dashboard';
export const Route=createFileRoute('/_authenticated/dashboard')({head:()=>head('Tableau de bord','Vos prospects, devis et prochaines relances dans votre espace commercial privé.'),loader:({context})=>context.queryClient.ensureQueryData(crmQuery()),component:Page});
function Page(){const {data}=useSuspenseQuery(crmQuery());return <Dashboard data={data}/>;}
