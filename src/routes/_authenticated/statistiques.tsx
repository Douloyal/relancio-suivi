import {createFileRoute} from '@tanstack/react-router';
import {crmQuery} from '@/lib/crm.functions';
import {head} from '@/lib/crm';
import {Statistics} from '@/components/relancio/statistics';
export const Route=createFileRoute('/_authenticated/statistiques')({head:()=>head('Statistiques','Analysez votre conversion et vos résultats commerciaux Relancio.'),loader:({context})=>context.queryClient.ensureQueryData(crmQuery()),component:Statistics});
