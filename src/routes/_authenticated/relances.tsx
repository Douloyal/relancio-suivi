import {createFileRoute} from '@tanstack/react-router';
import {crmQuery} from '@/lib/crm.functions';
import {head} from '@/lib/crm';
import {Records} from '@/components/relancio/records';
export const Route=createFileRoute('/_authenticated/relances')({head:()=>head('Relances','Retrouvez les prochains suivis et les contacts à relancer aujourd’hui.'),loader:({context})=>context.queryClient.ensureQueryData(crmQuery()),component:()=> <Records mode="reminders"/>});
