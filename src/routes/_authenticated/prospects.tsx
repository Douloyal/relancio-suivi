import {createFileRoute} from '@tanstack/react-router';
import {crmQuery} from '@/lib/crm.functions';
import {head} from '@/lib/crm';
import {Records} from '@/components/relancio/records';
export const Route=createFileRoute('/_authenticated/prospects')({head:()=>head('Prospects','Gérez les coordonnées, statuts et interactions de vos prospects.'),loader:({context})=>context.queryClient.ensureQueryData(crmQuery()),component:()=> <Records mode="prospects"/>});
