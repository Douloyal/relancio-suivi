import {createFileRoute} from '@tanstack/react-router';
import {crmQuery} from '@/lib/crm.functions';
import {head} from '@/lib/crm';
import {Records} from '@/components/relancio/records';
export const Route=createFileRoute('/_authenticated/devis')({head:()=>head('Devis','Suivez les montants et les statuts de vos propositions commerciales.'),loader:({context})=>context.queryClient.ensureQueryData(crmQuery()),component:()=> <Records mode="quotes"/>});
