import {createFileRoute} from '@tanstack/react-router';
import {crmQuery} from '@/lib/crm.functions';
import {head} from '@/lib/crm';
import {SettingsPage} from '@/components/relancio/settings';
export const Route=createFileRoute('/_authenticated/parametres')({head:()=>head('Paramètres','Personnalisez votre entreprise et la langue de votre espace Relancio.'),loader:({context})=>context.queryClient.ensureQueryData(crmQuery()),component:SettingsPage});
